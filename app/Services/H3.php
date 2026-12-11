<?php

/*
 * Copyright 2016-2022 Uber Technologies, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Modified for Reisetagebuch: latLngToCell and its lookup tables translated from C
 * (h3Index.c, faceijk.c, coordijk.c, baseCells.c of uber/h3 v4.1.0) to PHP; added
 * cellsAlongLine, descendantRange and parentMasks. See H3.LICENSE next to this file.
 */

declare(strict_types=1);

namespace App\Services;

/**
 * PHP port of H3's latLngToCell, so no Postgres or PHP extension is needed.
 * Cells are returned as the native 64-bit integer.
 */
class H3
{
    public const int RESOLUTION = 10;

    /** Sampling distance along lines, below the ~66 m inner radius of a resolution 10 cell. */
    private const float LINE_STEP_METERS = 40.0;

    private const float EARTH_RADIUS_METERS = 6371007.180918475;

    private const float RES0_U_GNOMONIC = 0.38196601125010500003;

    private const float M_AP7_ROT_RADS = 0.333473172251832115336090755351601070065900389;

    private const float M_SIN60 = 0.8660254037844386467637231707529361834714;

    private const float M_SQRT7 = 2.6457513110645905905016157536392604257102;

    private const float EPSILON = 0.0000000000000001;

    /** All 15 digits set to 7 (unused), mode/resolution/base cell empty. */
    private const int H3_INIT = 35184372088831;

    /** ijk unit vectors indexed by digit */
    private const array UNIT_VECS = [[0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1], [1, 0, 0], [1, 0, 1], [1, 1, 0]];

    private const array ROTATE_60_CCW = [0, 5, 3, 1, 6, 4, 2];

    private const array ROTATE_60_CW = [0, 3, 6, 2, 5, 1, 4];

    /** per icosahedron face: center lat, center lng (radians), center x, y, z, azimuth of the class II i-axis */
    private const FACES = [
        [0.803582649718989942, 1.248397419617396099, 0.2199307791404606, 0.6583691780274996, 0.7198475378926182, 5.619958268523939882],
        [1.307747883455638156, 2.536945009877921159, -0.2139234834501421, 0.1478171829550703, 0.9656017935214205, 5.760339081714187279],
        [1.054751253523952054, -1.347517358900396623, 0.1092625278784797, -0.4811951572873210, 0.8697775121287253, 0.780213654393430055],
        [0.600191595538186799, -0.450603909469755746, 0.7428567301586791, -0.3593941678278028, 0.5648005936517033, 0.430469363979999913],
        [0.491715428198773866, 0.401988202911306943, 0.8112534709140969, 0.3448953237639384, 0.4721387736413930, 6.130269123335111400],
        [0.172745327415618701, 1.678146885280433686, -0.1055498149613921, 0.9794457296411413, 0.1718874610009365, 2.692877706530642877],
        [0.605929321571350690, 2.953923329812411617, -0.8075407579970092, 0.1533552485898818, 0.5695261994882688, 2.982963003477243874],
        [0.427370518328979641, -1.888876200336285401, -0.2846148069787907, -0.8644080972654206, 0.4144792552473539, 3.532912002790141181],
        [-0.079066118549212831, -0.733429513380867741, 0.7405621473854482, -0.6673299564565524, -0.0789837646326737, 3.494305004259568154],
        [-0.230961644455383637, 0.506495587332349035, 0.8512303986474293, 0.4722343788582681, -0.2289137388687808, 3.003214169499538391],
        [0.079066118549212831, 2.408163140208925497, -0.7405621473854481, 0.6673299564565524, 0.0789837646326737, 5.930472956509811562],
        [0.230961644455383637, -2.635097066257444203, -0.8512303986474292, -0.4722343788582682, 0.2289137388687808, 0.138378484090254847],
        [-0.172745327415618701, -1.463445768309359553, 0.1055498149613919, -0.9794457296411413, -0.1718874610009365, 0.448714947059150361],
        [-0.605929321571350690, -0.187669323777381622, 0.8075407579970092, -0.1533552485898819, -0.5695261994882688, 0.158629650112549365],
        [-0.427370518328979641, 1.252716453253507838, 0.2846148069787908, 0.8644080972654204, -0.4144792552473539, 5.891865957979238535],
        [-0.600191595538186799, 2.690988744120037492, -0.7428567301586791, 0.3593941678278027, -0.5648005936517033, 2.711123289609793325],
        [-0.491715428198773866, -2.739604450678486295, -0.8112534709140971, -0.3448953237639382, -0.4721387736413930, 3.294508837434268316],
        [-0.803582649718989942, -1.893195233972397139, -0.2199307791404607, -0.6583691780274996, -0.7198475378926182, 3.804819692245439833],
        [-1.307747883455638156, -0.604647643711872080, 0.2139234834501420, -0.1478171829550704, -0.9656017935214205, 3.664438879055192436],
        [-1.054751253523952054, 1.794075294689396615, -0.1092625278784796, 0.4811951572873210, -0.8697775121287253, 2.361378999196363184],
    ];

    private const BASE_CELLS = [
        16, 18, 24, 33, 30, 32, 49, 48, 50, 8, 5, 10, 22, 16, 18, 41, 33, 30, 4, 0, 2, 15, 8, 5, 31, 22, 16,
        2, 6, 14, 10, 11, 17, 24, 23, 25, 0, 1, 9, 5, 2, 6, 18, 10, 11, 4, 3, 7, 8, 0, 1, 16, 5, 2,
        7, 21, 38, 9, 19, 34, 14, 20, 36, 3, 13, 29, 1, 7, 21, 6, 9, 19, 4, 12, 26, 0, 3, 13, 2, 1, 7,
        26, 42, 58, 29, 43, 62, 38, 47, 64, 12, 28, 44, 13, 26, 42, 21, 29, 43, 4, 15, 31, 3, 12, 28, 7, 13, 26,
        31, 41, 49, 44, 53, 61, 58, 65, 75, 15, 22, 33, 28, 31, 41, 42, 44, 53, 4, 8, 16, 12, 15, 22, 26, 28, 31,
        50, 48, 49, 32, 30, 33, 24, 18, 16, 70, 67, 66, 52, 50, 48, 37, 32, 30, 83, 87, 85, 74, 70, 67, 57, 52, 50,
        25, 23, 24, 17, 11, 10, 14, 6, 2, 45, 39, 37, 35, 25, 23, 27, 17, 11, 63, 59, 57, 56, 45, 39, 46, 35, 25,
        36, 20, 14, 34, 19, 9, 38, 21, 7, 55, 40, 27, 54, 36, 20, 51, 34, 19, 72, 60, 46, 73, 55, 40, 71, 54, 36,
        64, 47, 38, 62, 43, 29, 58, 42, 26, 84, 69, 51, 82, 64, 47, 76, 62, 43, 97, 89, 71, 98, 84, 69, 96, 82, 64,
        75, 65, 58, 61, 53, 44, 49, 41, 31, 94, 86, 76, 81, 75, 65, 66, 61, 53, 107, 104, 96, 101, 94, 86, 85, 81, 75,
        57, 59, 63, 74, 78, 79, 83, 92, 95, 37, 39, 45, 52, 57, 59, 70, 74, 78, 24, 23, 25, 32, 37, 39, 50, 52, 57,
        46, 60, 72, 56, 68, 80, 63, 77, 90, 27, 40, 55, 35, 46, 60, 45, 56, 68, 14, 20, 36, 17, 27, 40, 25, 35, 46,
        71, 89, 97, 73, 91, 103, 72, 88, 105, 51, 69, 84, 54, 71, 89, 55, 73, 91, 38, 47, 64, 34, 51, 69, 36, 54, 71,
        96, 104, 107, 98, 110, 115, 97, 111, 119, 76, 86, 94, 82, 96, 104, 84, 98, 110, 58, 65, 75, 62, 76, 86, 64, 82, 96,
        85, 87, 83, 101, 102, 100, 107, 112, 114, 66, 67, 70, 81, 85, 87, 94, 101, 102, 49, 48, 50, 61, 66, 67, 75, 81, 85,
        95, 92, 83, 79, 78, 74, 63, 59, 57, 109, 108, 100, 93, 95, 92, 77, 79, 78, 117, 118, 114, 106, 109, 108, 90, 93, 95,
        90, 77, 63, 80, 68, 56, 72, 60, 46, 106, 93, 79, 99, 90, 77, 88, 80, 68, 117, 109, 95, 113, 106, 93, 105, 99, 90,
        105, 88, 72, 103, 91, 73, 97, 89, 71, 113, 99, 80, 116, 105, 88, 111, 103, 91, 117, 106, 90, 121, 113, 99, 119, 116, 105,
        119, 111, 97, 115, 110, 98, 107, 104, 96, 121, 116, 103, 120, 119, 111, 112, 115, 110, 117, 113, 105, 118, 121, 116, 114, 120, 119,
        114, 112, 107, 100, 102, 101, 83, 87, 85, 118, 120, 115, 108, 114, 112, 92, 100, 102, 117, 121, 119, 109, 118, 120, 95, 108, 114,
    ];

    private const BASE_CELL_ROTATIONS = [
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 5, 5, 0, 0, 0, 1, 0, 0, 0, 5, 5, 1, 0, 5, 1, 0, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 5, 5, 0, 0, 0, 1, 0, 0, 1, 5, 5, 1, 0, 5, 1, 0, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 5, 5, 0, 0, 0, 1, 0, 0, 2, 5, 5, 1, 0, 5, 1, 0, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 5, 5, 0, 0, 0, 1, 0, 0, 3, 5, 5, 1, 0, 5, 1, 0, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 5, 5, 0, 0, 0, 1, 0, 0, 4, 5, 5, 1, 0, 5, 1, 0, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 0, 3, 3, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 0, 1, 3, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 0, 3, 3, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 0, 3, 3, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 0, 3, 3, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 0, 3, 3, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 0, 3, 3, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 0, 3, 3, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 0, 3, 3, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 0, 3, 3, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 3, 3, 0, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 3, 3, 0, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 3, 3, 0, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 3, 3, 0, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 3, 3, 0, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 3, 3, 0, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 3, 3, 0, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 3, 3, 0, 0,
        0, 0, 3, 0, 3, 3, 3, 3, 3, 0, 3, 3, 0, 0, 0, 3, 0, 3, 0, 3, 3, 3, 0, 3, 3, 0, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 0, 5, 1, 0, 0, 1, 0, 0, 4, 5, 5, 1, 0, 0, 1, 1, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 0, 5, 1, 0, 0, 1, 0, 0, 3, 5, 5, 1, 0, 0, 1, 1, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 0, 5, 1, 0, 0, 1, 0, 0, 2, 5, 5, 1, 0, 0, 1, 1, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 0, 5, 1, 0, 0, 1, 0, 0, 1, 5, 5, 1, 0, 0, 1, 1, 0,
        0, 0, 0, 0, 0, 3, 1, 3, 3, 0, 0, 5, 1, 0, 0, 1, 0, 0, 0, 5, 5, 1, 0, 0, 1, 1, 0,
    ];

    /** pentagon base cell => faces with clockwise offset */
    private const PENTAGONS = [
        4 => [-1, -1],
        14 => [2, 6],
        24 => [1, 5],
        38 => [3, 7],
        49 => [0, 9],
        58 => [4, 8],
        63 => [11, 15],
        72 => [12, 16],
        83 => [10, 19],
        97 => [13, 17],
        107 => [14, 18],
        117 => [-1, -1],
    ];

    public static function latLngToCell(float $lat, float $lng, int $res = self::RESOLUTION): int
    {
        [$face, $i, $j, $k] = self::geoToFaceIjk(deg2rad($lat), deg2rad($lng), $res);

        return self::faceIjkToH3($face, $i, $j, $k, $res);
    }

    /**
     * Cells touched by a polyline, sampled every LINE_STEP_METERS.
     *
     * @param  iterable<array{0: float, 1: float}>  $latLngs
     * @return int[] unique cells
     */
    public static function cellsAlongLine(iterable $latLngs, int $res = self::RESOLUTION): array
    {
        $cells = [];
        $prev = null;
        foreach ($latLngs as [$lat, $lng]) {
            if ($prev !== null) {
                [$pLat, $pLng] = $prev;
                // equirectangular distance is precise enough for densifying short segments
                $dx = deg2rad($lng - $pLng) * cos(deg2rad(($lat + $pLat) / 2));
                $dy = deg2rad($lat - $pLat);
                $steps = (int) ceil(sqrt($dx * $dx + $dy * $dy) * self::EARTH_RADIUS_METERS / self::LINE_STEP_METERS);
                for ($s = 1; $s < $steps; $s++) {
                    $f = $s / $steps;
                    $cells[self::latLngToCell($pLat + ($lat - $pLat) * $f, $pLng + ($lng - $pLng) * $f, $res)] = true;
                }
            }
            $cells[self::latLngToCell($lat, $lng, $res)] = true;
            $prev = [$lat, $lng];
        }

        return array_keys($cells);
    }

    /**
     * Lowest and highest index a descendant of $cell at $childRes can have. Descendants are numerically
     * contiguous because the digits are ordered from coarse to fine below the constant resolution bits.
     *
     * @return array{0: int, 1: int}
     */
    public static function descendantRange(int $cell, int $childRes = self::RESOLUTION): array
    {
        $base = ($cell & ~(15 << 52)) | ($childRes << 52);
        $belowCell = (1 << (3 * (15 - (($cell >> 52) & 15)))) - 1;
        $belowChild = (1 << (3 * (15 - $childRes))) - 1;

        return [($base & ~$belowCell) | $belowChild, $base | $belowCell];
    }

    /**
     * Bitmasks turning any finer cell into its parent at $res via `(cell & keep) | set`.
     *
     * @return array{keep: int, set: int}
     */
    public static function parentMasks(int $res): array
    {
        $belowParent = (1 << (3 * (15 - $res))) - 1;

        return ['keep' => ~((15 << 52) | $belowParent), 'set' => ($res << 52) | $belowParent];
    }

    /** @return array{0: int, 1: int, 2: int, 3: int} face, i, j, k */
    private static function geoToFaceIjk(float $lat, float $lng, int $res): array
    {
        // closest face by squared distance on the unit sphere
        $cosLat = cos($lat);
        $x = cos($lng) * $cosLat;
        $y = sin($lng) * $cosLat;
        $z = sin($lat);
        $face = 0;
        $sqd = 5.0;
        foreach (self::FACES as $f => $c) {
            $d = ($c[2] - $x) ** 2 + ($c[3] - $y) ** 2 + ($c[4] - $z) ** 2;
            if ($d < $sqd) {
                $face = $f;
                $sqd = $d;
            }
        }

        $r = acos(1 - $sqd / 2);
        if ($r < self::EPSILON) {
            return [$face, ...self::hex2dToIjk(0.0, 0.0)];
        }

        [$fLat, $fLng] = self::FACES[$face];
        $azimuth = atan2(
            cos($lat) * sin($lng - $fLng),
            cos($fLat) * sin($lat) - sin($fLat) * cos($lat) * cos($lng - $fLng)
        );
        $theta = self::posAngle(self::FACES[$face][5] - self::posAngle($azimuth));
        if ($res % 2 === 1) {
            $theta = self::posAngle($theta - self::M_AP7_ROT_RADS);
        }

        $r = tan($r) / self::RES0_U_GNOMONIC;
        for ($n = 0; $n < $res; $n++) {
            $r *= self::M_SQRT7;
        }

        return [$face, ...self::hex2dToIjk($r * cos($theta), $r * sin($theta))];
    }

    private static function posAngle(float $rads): float
    {
        $tmp = $rads < 0.0 ? $rads + 2 * M_PI : $rads;
        if ($rads >= 2 * M_PI) {
            $tmp -= 2 * M_PI;
        }

        return $tmp;
    }

    /** @return array{0: int, 1: int, 2: int} */
    private static function hex2dToIjk(float $x, float $y): array
    {
        $a1 = abs($x);
        $a2 = abs($y);
        $x2 = $a2 / self::M_SIN60;
        $x1 = $a1 + $x2 / 2.0;
        $m1 = (int) $x1;
        $m2 = (int) $x2;
        $r1 = $x1 - $m1;
        $r2 = $x2 - $m2;

        if ($r1 < 0.5) {
            if ($r1 < 1.0 / 3.0) {
                $i = $m1;
                $j = $r2 < (1.0 + $r1) / 2.0 ? $m2 : $m2 + 1;
            } else {
                $j = $r2 < (1.0 - $r1) ? $m2 : $m2 + 1;
                $i = ((1.0 - $r1) <= $r2 && $r2 < (2.0 * $r1)) ? $m1 + 1 : $m1;
            }
        } elseif ($r1 < 2.0 / 3.0) {
            $j = $r2 < (1.0 - $r1) ? $m2 : $m2 + 1;
            $i = ((2.0 * $r1 - 1.0) < $r2 && $r2 < (1.0 - $r1)) ? $m1 : $m1 + 1;
        } else {
            $i = $m1 + 1;
            $j = $r2 < ($r1 / 2.0) ? $m2 : $m2 + 1;
        }

        // fold across the axes if necessary
        if ($x < 0.0) {
            if ($j % 2 === 0) {
                $i -= 2 * ($i - intdiv($j, 2));
            } else {
                $i -= 2 * ($i - intdiv($j + 1, 2)) + 1;
            }
        }
        if ($y < 0.0) {
            $i -= intdiv(2 * $j + 1, 2);
            $j = -$j;
        }

        return self::normalize($i, $j, 0);
    }

    /** @return array{0: int, 1: int, 2: int} */
    private static function normalize(int $i, int $j, int $k): array
    {
        if ($i < 0) {
            $j -= $i;
            $k -= $i;
            $i = 0;
        }
        if ($j < 0) {
            $i -= $j;
            $k -= $j;
            $j = 0;
        }
        if ($k < 0) {
            $i -= $k;
            $j -= $k;
            $k = 0;
        }
        $min = min($i, $j, $k);

        return [$i - $min, $j - $min, $k - $min];
    }

    private static function faceIjkToH3(int $face, int $i, int $j, int $k, int $res): int
    {
        $h = self::H3_INIT | (1 << 59) | ($res << 52);

        // build the index from finest resolution up, walking ijk to the base cell
        for ($r = $res - 1; $r >= 0; $r--) {
            [$oi, $oj, $ok] = [$i, $j, $k];
            $ci = $i - $k;
            $cj = $j - $k;
            if (($r + 1) % 2 === 1) {
                // class III: rotate ccw
                [$i, $j, $k] = self::normalize((int) round((3 * $ci - $cj) / 7.0), (int) round(($ci + 2 * $cj) / 7.0), 0);
                [$di, $dj, $dk] = self::normalize(3 * $i + $j, 3 * $j + $k, $i + 3 * $k);
            } else {
                // class II: rotate cw
                [$i, $j, $k] = self::normalize((int) round((2 * $ci + $cj) / 7.0), (int) round((3 * $cj - $ci) / 7.0), 0);
                [$di, $dj, $dk] = self::normalize(3 * $i + $k, $i + 3 * $j, $j + 3 * $k);
            }
            $diff = self::normalize($oi - $di, $oj - $dj, $ok - $dk);
            $h = self::setDigit($h, $r + 1, (int) array_search($diff, self::UNIT_VECS, true));
        }

        $lookup = $face * 27 + $i * 9 + $j * 3 + $k;
        $baseCell = self::BASE_CELLS[$lookup];
        $rotations = self::BASE_CELL_ROTATIONS[$lookup];
        $h |= $baseCell << 45;

        if (isset(self::PENTAGONS[$baseCell])) {
            // force rotation out of missing k-axes sub-sequence
            if (self::leadingNonZeroDigit($h, $res) === 1) {
                $h = in_array($face, self::PENTAGONS[$baseCell], true)
                    ? self::rotate($h, $res, self::ROTATE_60_CW)
                    : self::rotate($h, $res, self::ROTATE_60_CCW);
            }
            for ($n = 0; $n < $rotations; $n++) {
                $h = self::rotatePent60ccw($h, $res);
            }
        } else {
            for ($n = 0; $n < $rotations; $n++) {
                $h = self::rotate($h, $res, self::ROTATE_60_CCW);
            }
        }

        return $h;
    }

    private static function getDigit(int $h, int $r): int
    {
        return ($h >> ((15 - $r) * 3)) & 7;
    }

    private static function setDigit(int $h, int $r, int $digit): int
    {
        $shift = (15 - $r) * 3;

        return ($h & ~(7 << $shift)) | ($digit << $shift);
    }

    private static function leadingNonZeroDigit(int $h, int $res): int
    {
        for ($r = 1; $r <= $res; $r++) {
            if ($digit = self::getDigit($h, $r)) {
                return $digit;
            }
        }

        return 0;
    }

    /** @param  int[]  $map */
    private static function rotate(int $h, int $res, array $map): int
    {
        for ($r = 1; $r <= $res; $r++) {
            $h = self::setDigit($h, $r, $map[self::getDigit($h, $r)]);
        }

        return $h;
    }

    private static function rotatePent60ccw(int $h, int $res): int
    {
        $foundFirstNonZeroDigit = false;
        for ($r = 1; $r <= $res; $r++) {
            $h = self::setDigit($h, $r, self::ROTATE_60_CCW[self::getDigit($h, $r)]);
            if (! $foundFirstNonZeroDigit && self::getDigit($h, $r) !== 0) {
                $foundFirstNonZeroDigit = true;
                // adjust for deleted k-axes sequence
                if (self::leadingNonZeroDigit($h, $res) === 1) {
                    $h = self::rotate($h, $res, self::ROTATE_60_CCW);
                }
            }
        }

        return $h;
    }
}
