<?php

declare(strict_types=1);

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Http\Resources\H3CellsDto;
use App\Http\Resources\H3FocusDto;
use App\Repositories\H3CellRepository;
use App\Services\H3;

class H3CellController extends Controller
{
    public function __construct(private readonly H3CellRepository $h3CellRepository) {}

    /** @param  string[]|null  $within  hex H3 indexes the result is limited to */
    public function getVisitedCells(string $userId, int $resolution = H3::RESOLUTION, ?array $within = null): H3CellsDto
    {
        return new H3CellsDto($this->h3CellRepository->getVisitedCells(
            $userId,
            $resolution,
            $within === null ? null : array_map(hexdec(...), $within)
        ));
    }

    public function getFocus(string $userId): H3FocusDto
    {
        // res 4 cells (~26 km edge) roughly match a region, e.g. a home town and its surroundings
        return new H3FocusDto($this->h3CellRepository->getDensestCell($userId, 4));
    }
}
