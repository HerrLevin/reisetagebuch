<?php

namespace App\Repositories;

use App\Services\H3;
use Illuminate\Support\Facades\DB;

class H3CellRepository
{
    /** All visited res 10 cells of a user (bound twice), duplicates included. */
    private const string VISITED_CELLS = '
        SELECT cell FROM waypoint_h3_cells WHERE user_id = ?
        UNION ALL
        SELECT unnest(post_h3_cells.cells) FROM post_h3_cells
        JOIN posts ON posts.id = post_h3_cells.post_id
        WHERE posts.user_id = ?
    ';

    /** @param  int[]  $cells */
    public function setPostCells(string $postId, array $cells): void
    {
        DB::table('post_h3_cells')->upsert(
            ['post_id' => $postId, 'cells' => '{'.implode(',', $cells).'}'],
            ['post_id'],
            ['cells']
        );
    }

    /**
     * Cells of a user's waypoints and posts, grouped to $resolution; a cell vanishes once no waypoint
     * or post covers it anymore.
     *
     * @param  int[]|null  $within  only cells descending from one of these (coarser) cells
     * @return string[] H3 indexes as hex strings
     */
    public function getVisitedCells(string $userId, int $resolution = H3::RESOLUTION, ?array $within = null): array
    {
        $masks = H3::parentMasks($resolution);
        $bindings = [$masks['keep'], $masks['set'], $userId, $userId];
        $where = '';
        if ($within !== null) {
            $ranges = array_map(fn (int $cell) => H3::descendantRange($cell), $within);
            $where = 'WHERE '.(implode(' OR ', array_fill(0, count($ranges), 'cell BETWEEN ? AND ?')) ?: 'false');
            $bindings = [...$bindings, ...array_merge(...$ranges)];
        }

        return array_column(DB::select(
            'SELECT DISTINCT to_hex((cell & ?) | ?) AS cell FROM ('.self::VISITED_CELLS.') visited '.$where,
            $bindings
        ), 'cell');
    }

    /** The cell at $resolution containing the most visited cells, as hex string. */
    public function getDensestCell(string $userId, int $resolution): ?string
    {
        $masks = H3::parentMasks($resolution);

        return DB::scalar(
            'SELECT to_hex((cell & ?) | ?) FROM ('.self::VISITED_CELLS.') visited GROUP BY 1 ORDER BY count(*) DESC, 1 LIMIT 1',
            [$masks['keep'], $masks['set'], $userId, $userId]
        );
    }
}
