<?php

declare(strict_types=1);

namespace App\Http\Controllers\Backend;

use App\Enums\TransportMode;
use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Repositories\CountryRepository;
use App\Repositories\H3CellRepository;
use App\Repositories\PostRepository;
use App\Repositories\TransportTripRepository;
use App\Repositories\UserStatisticsRepository;
use App\Services\H3;
use Carbon\Carbon;
use Clickbar\Magellan\Data\Geometries\LineString;
use Clickbar\Magellan\Data\Geometries\Point;
use Illuminate\Support\Facades\Log;
use Location\Coordinate;
use Location\Distance\Vincenty;
use Location\Polyline;
use Throwable;

class CalculateTransportStatsController extends Controller
{
    public function __construct(
        private readonly PostRepository $postRepository,
        private readonly TransportTripRepository $transportTripRepository,
        private readonly UserStatisticsRepository $statisticsRepository,
        private readonly CountryRepository $countryRepository,
        private readonly H3CellRepository $h3CellRepository,
    ) {}

    private function getPost(string $transportPostId): ?Post
    {
        $post = $this->postRepository->internalGetById($transportPostId);
        if ($post->transportPost === null) {
            Log::warning('Transport post not found for distance calculation', ['post_id' => $transportPostId, 'post' => $post]);

            return null;
        }

        return $post;
    }

    public function calculateStatsForPost(string $transportPostId, bool $countryCalculation = false): void
    {
        $post = $this->getPost($transportPostId);
        if ($post === null) {
            return;
        }

        if ($post->transportPost->user_geometry) {
            $distance = $this->calculateDistanceForLine($post->transportPost->user_geometry);
        } else {
            $distance = $this->calculateDistance($post);
        }

        $duration = $this->calculateDuration($post);
        $transitedCountryCodes = [];
        if ($countryCalculation) {
            $lineString = $this->groundLineString($post);
            $transitedCountryCodes = $lineString ? $this->countryRepository->getCountriesAlongLine($lineString) : [];
            $this->h3CellRepository->setPostCells($post->id, $this->calculateH3Cells($post, $lineString));
        }

        $originalDistance = $post->transportPost->distance;
        $originalDuration = $post->transportPost->duration;

        $this->postRepository->updateStats($post->id, $distance, $duration, $transitedCountryCodes);
        $this->statisticsRepository->updateTransportPostStats($post->user_id, $distance, $duration, $originalDistance, $originalDuration);
    }

    /** The travelled route on the ground; null for flights, which don't transit anything they fly over. */
    private function groundLineString(Post $post): ?LineString
    {
        $mode = $post->transportPost->transportTrip?->mode;
        if ($mode !== null && TransportMode::tryFrom($mode) === TransportMode::AIRPLANE) {
            return null;
        }

        $lineString = $post->transportPost->user_geometry ?? $this->buildLineStringForPost($post);
        if ($lineString === null || count($lineString->getPoints()) < 2) {
            return null;
        }

        return $lineString;
    }

    /** @return int[] */
    private function calculateH3Cells(Post $post, ?LineString $lineString): array
    {
        $cells = H3::cellsAlongLine(array_map(
            fn (Point $point) => [$point->getLatitude(), $point->getLongitude()],
            $lineString?->getPoints() ?? []
        ));

        foreach ([$post->transportPost->originStop, $post->transportPost->destinationStop] as $stop) {
            if ($point = $stop?->location?->location) {
                $cells[] = H3::latLngToCell($point->getLatitude(), $point->getLongitude());
            }
        }

        return array_values(array_unique($cells));
    }

    private function buildLineStringForPost(Post $post): ?LineString
    {
        try {
            $stops = $this->transportTripRepository->getStopsBetween(
                $post->transportPost->transport_trip_id,
                $post->transportPost->originStop->stop_sequence,
                $post->transportPost->destinationStop->stop_sequence,
            );
            // remove last stop, its route segment leads to the next stop after the destination
            $stops->pop();

            $points = [];
            foreach ($stops as $stop) {
                if ($stop->routeSegment?->geometry) {
                    array_push($points, ...$stop->routeSegment->geometry->getPoints());
                }
            }

            if (empty($points)) {
                return null;
            }

            return LineString::make($points);
        } catch (Throwable $e) {
            Log::error('Error building line string for transport post', ['error' => $e->getMessage()]);

            return null;
        }
    }

    private function calculateDistance(Post $post): ?int
    {
        try {
            $stops = $this->transportTripRepository->getStopsBetween(
                $post->transportPost->transport_trip_id,
                $post->transportPost->originStop->stop_sequence,
                $post->transportPost->destinationStop->stop_sequence,
            );
            // remove last stop from stops
            $stops->pop();
            $distance = 0;
            foreach ($stops as $stop) {
                $distance += $stop->routeSegment->distance ?? 0;
            }
            Log::debug('Calculated distance for transport post', ['post_id' => $post->id, 'distance' => $distance]);

            return $distance;
        } catch (Throwable $e) {
            // Log any other errors that occur during distance calculation.
            Log::error('Error calculating distance for transport post', ['error' => $e->getMessage()]);

            return null;
        }
    }

    private function calculateDistanceForLine(LineString $lineString): int
    {
        $track = new Polyline;
        foreach ($lineString->getPoints() as $coordinate) {
            $track->addPoint(new Coordinate($coordinate->getLatitude(), $coordinate->getLongitude()));
        }

        return (int) $track->getLength(new Vincenty);
    }

    private function calculateDuration(Post $post): int
    {
        $arrival = $this->arrival($post);
        $departure = $this->departure($post);

        return (int) abs($arrival->diffInSeconds($departure));
    }

    private function arrival(Post $post): Carbon
    {
        if ($post->transportPost->manual_arrival) {
            return $post->transportPost->manual_arrival;
        }

        $arrivalTime = $post->transportPost->destinationStop->arrival_time;

        return $arrivalTime->addSeconds($post->transportPost->destinationStop->arrival_delay);
    }

    private function departure(Post $post): Carbon
    {
        if ($post->transportPost->manual_departure) {
            return $post->transportPost->manual_departure;
        }

        $departureTime = $post->transportPost->originStop->departure_time;

        return $departureTime->addSeconds($post->transportPost->originStop->departure_delay);
    }
}
