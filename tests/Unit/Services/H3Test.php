<?php

namespace Tests\Unit\Services;

use App\Services\H3;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class H3Test extends TestCase
{
    /** Reference values from h3-js 4.5.0 (the port was diffed against it on ~27k points). */
    public static function referenceCells(): array
    {
        return [
            'berlin res 10' => [52.52, 13.405, 10, '8a1f1d48945ffff'],
            'berlin res 9 (class III)' => [52.52, 13.405, 9, '891f1d48947ffff'],
            'berlin res 15' => [52.52, 13.405, 15, '8f1f1d48945d998'],
            'near pentagon' => [63.81009634413665, 10.531693262345886, 10, '8a0806695d17fff'],
            'pentagon center area' => [64.69588130392974, 10.535069582052326, 10, '8a0800000577fff'],
            'north pole' => [90.0, 0.0, 10, '8a0326233ab7fff'],
            'res 0' => [52.52, 13.405, 0, '801ffffffffffff'],
        ];
    }

    #[DataProvider('referenceCells')]
    public function test_lat_lng_to_cell_matches_reference(float $lat, float $lng, int $res, string $expected): void
    {
        $this->assertSame($expected, dechex(H3::latLngToCell($lat, $lng, $res)));
    }

    public function test_cells_along_line_cover_both_ends_without_duplicates(): void
    {
        // ~1.1 km along a meridian
        $cells = H3::cellsAlongLine([[52.52, 13.405], [52.53, 13.405]]);

        $this->assertContains(H3::latLngToCell(52.52, 13.405), $cells);
        $this->assertContains(H3::latLngToCell(52.53, 13.405), $cells);
        $this->assertSame($cells, array_values(array_unique($cells)));
        // res 10 cells are ~130 m across, so a gap-free line needs roughly 8+ of them
        $this->assertGreaterThanOrEqual(8, count($cells));
    }
}
