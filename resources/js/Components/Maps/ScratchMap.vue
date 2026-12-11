<script setup lang="ts">
import { api } from '@/api';
import BaseMapWrapper from '@/Components/Maps/BaseMapWrapper.vue';
import { MglFillLayer, MglGeoJsonSource } from '@indoorequal/vue-maplibre-gl';
import type { Feature, MultiPolygon, Position } from 'geojson';
import {
    cellToLatLng,
    cellsToMultiPolygon,
    POLYGON_TO_CELLS_FLAGS,
    polygonToCellsExperimental,
} from 'h3-js';
import type { Map } from 'maplibre-gl';
import { ref } from 'vue';

const MAX_RESOLUTION = 10;
const FOCUS_ZOOM = 6;
const SCRATCH_COLOR = '#9ca3af';
// Web Mercator latitude limit
const WORLD: Position[] = [
    [-180, -85.0511],
    [180, -85.0511],
    [180, 85.0511],
    [-180, 85.0511],
    [-180, -85.0511],
];

const mask = ref<Feature<MultiPolygon>>(scratchMask([]));
let latestRequest = 0;

/** Roughly a handful of pixels per cell edge: each zoom level halves, each resolution divides by ~2.65. */
function resolutionForZoom(zoom: number): number {
    return Math.min(MAX_RESOLUTION, Math.max(0, Math.round(zoom * 0.72 + 0.4)));
}

/** Coarse cells covering the viewport, or undefined when it is too wide to describe as a box. */
function viewportCells(map: Map, resolution: number): string[] | undefined {
    const bounds = map.getBounds();
    const width = bounds.getEast() - bounds.getWest();
    if (width >= 90) {
        return undefined;
    }

    const south = Math.max(bounds.getSouth(), WORLD[0][1]);
    const north = Math.min(bounds.getNorth(), WORLD[2][1]);
    const west = ((((bounds.getWest() + 180) % 360) + 360) % 360) - 180;
    const east = west + width;
    // split boxes crossing the antimeridian
    const boxes =
        east > 180
            ? [
                  [west, 180],
                  [-180, east - 360],
              ]
            : [[west, east]];

    // ~20x coarser than the displayed cells keeps the list short
    const coverResolution = Math.max(0, resolution - 3);
    return boxes.flatMap(([w, e]) =>
        polygonToCellsExperimental(
            [
                [w, south],
                [e, south],
                [e, north],
                [w, north],
                [w, south],
            ],
            coverResolution,
            POLYGON_TO_CELLS_FLAGS.containmentOverlapping,
            true,
        ),
    );
}

/**
 * The whole world with the visited cells cut out. MapLibre tells holes apart by their winding,
 * so visited outlines are reversed into holes and unvisited gaps inside them back into fills.
 */
function scratchMask(cells: string[]): Feature<MultiPolygon> {
    // shortcut: cells crossing the antimeridian render as smeared holes, only relevant for coarse zooms over the Pacific
    const visited = cellsToMultiPolygon(cells, true);
    return {
        type: 'Feature',
        properties: {},
        geometry: {
            type: 'MultiPolygon',
            coordinates: [
                [WORLD, ...visited.map(([outer]) => [...outer].reverse())],
                ...visited.flatMap(([, ...gaps]) =>
                    gaps.map((gap) => [[...gap].reverse()]),
                ),
            ],
        },
    };
}

function loadCells({ map }: { map: Map }) {
    const resolution = resolutionForZoom(map.getZoom());
    const request = ++latestRequest;

    api.statistics
        .getH3CellsForUser({
            resolution,
            within: viewportCells(map, resolution),
        })
        .then((response) => {
            // a newer viewport was requested in the meantime
            if (request === latestRequest) {
                mask.value = scratchMask(response.data.cells);
            }
        })
        .catch((error) => {
            console.error('Error fetching scratch map cells:', error);
        });
}

/** Jump to the most visited region; the resulting moveend loads its cells. */
function focusVisited({ map }: { map: Map }) {
    api.statistics
        .getH3FocusForUser()
        .then((response) => {
            if (!response.data.cell) {
                loadCells({ map });
                return;
            }
            const [lat, lng] = cellToLatLng(response.data.cell);
            map.jumpTo({ center: [lng, lat], zoom: FOCUS_ZOOM });
        })
        .catch((error) => {
            console.error('Error fetching scratch map focus:', error);
            loadCells({ map });
        });
}
</script>

<template>
    <BaseMapWrapper
        :globe-projection="false"
        :zoom="2"
        height="40vh"
        @map:load="focusVisited"
        @map:moveend="loadCells"
    >
        <mgl-geo-json-source source-id="scratch-mask" :data="mask">
            <mgl-fill-layer
                layer-id="scratch-mask-fill"
                :paint="{ 'fill-color': SCRATCH_COLOR, 'fill-opacity': 0.85 }"
            />
        </mgl-geo-json-source>
    </BaseMapWrapper>
</template>
