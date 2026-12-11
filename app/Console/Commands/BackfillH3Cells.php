<?php

namespace App\Console\Commands;

use App\Jobs\CalculateStatsForTransportPost;
use App\Models\LocationPost;
use App\Models\TimestampedUserWaypoint;
use App\Models\TransportPost;
use App\Repositories\H3CellRepository;
use App\Services\H3;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Symfony\Component\Console\Command\Command as CommandAlias;

class BackfillH3Cells extends Command
{
    protected $signature = 'app:backfill-h3-cells {--chunk=1000}';

    protected $description = 'Backfill the H3 scratch-off cells from existing waypoints, location posts and transport posts';

    public function handle(H3CellRepository $h3CellRepository): int
    {
        $chunkSize = (int) $this->option('chunk');

        $this->info('Backfilling waypoint cells...');
        TimestampedUserWaypoint::whereNotNull('location')->chunkById($chunkSize, function ($waypoints) {
            DB::table('waypoint_h3_cells')->insertOrIgnore($waypoints->map(fn (TimestampedUserWaypoint $waypoint) => [
                'user_id' => $waypoint->user_id,
                'cell' => H3::latLngToCell($waypoint->location->getLatitude(), $waypoint->location->getLongitude()),
            ])->all());
        });

        $this->info('Backfilling location post cells...');
        LocationPost::with('location')->whereNotIn('post_id', DB::table('post_h3_cells')->select('post_id'))
            ->chunkById($chunkSize, function ($locationPosts) use ($h3CellRepository) {
                foreach ($locationPosts as $locationPost) {
                    if (! $point = $locationPost->location?->location) {
                        continue;
                    }
                    $h3CellRepository->setPostCells($locationPost->post_id, [H3::latLngToCell($point->getLatitude(), $point->getLongitude())]);
                }
            });

        $this->info('Dispatching cell calculation for existing transport posts...');
        TransportPost::whereNotIn('post_id', DB::table('post_h3_cells')->select('post_id'))
            ->chunkById($chunkSize, function ($transportPosts) {
                foreach ($transportPosts as $transportPost) {
                    CalculateStatsForTransportPost::dispatch($transportPost->post_id);
                }
            });

        return CommandAlias::SUCCESS;
    }
}
