<?php

namespace App\Http\Controllers\Api;

use App\Enums\Scopes\ReadScope;
use App\Http\Requests\H3CellsRequest;
use App\Http\Resources\H3CellsDto;
use App\Http\Resources\H3FocusDto;
use App\Services\H3;
use OpenApi\Attributes as OA;

class H3CellController extends Controller
{
    private \App\Http\Controllers\Backend\H3CellController $h3CellController;

    public function __construct(\App\Http\Controllers\Backend\H3CellController $h3CellController)
    {
        parent::__construct();
        $this->h3CellController = $h3CellController;
    }

    #[OA\Get(
        path: '/statistics/h3-cells',
        operationId: 'getH3CellsForUser',
        description: 'Return the H3 cells the user has visited, grouped to the given resolution, for a scratch-off map',
        summary: 'User visited H3 cells',
        security: [['passport' => [ReadScope::Statistics->value]]],
        tags: ['Statistics'],
        parameters: [
            new OA\Parameter(name: 'resolution', description: 'Resolution (0-10) to group the visited cells to', in: 'query', required: false, schema: new OA\Schema(type: 'integer', default: 10)),
            new OA\Parameter(name: 'within', description: 'Only return cells inside these H3 cells (hex), e.g. the ones covering the map viewport', in: 'query', required: false, schema: new OA\Schema(type: 'array', items: new OA\Items(type: 'string'), maxItems: 500)),
        ],
        responses: [new OA\Response(response: 200, description: Controller::OA_DESC_SUCCESS, content: new OA\JsonContent(ref: H3CellsDto::class))]
    )]
    public function index(H3CellsRequest $request): H3CellsDto
    {
        return $this->h3CellController->getVisitedCells(
            $this->auth->user()->id,
            (int) ($request->resolution ?? H3::RESOLUTION),
            $request->within
        );
    }

    #[OA\Get(
        path: '/statistics/h3-cells/focus',
        operationId: 'getH3FocusForUser',
        description: 'Return the region the user has visited most, to center the scratch-off map on',
        summary: 'User scratch-off map focus',
        security: [['passport' => [ReadScope::Statistics->value]]],
        tags: ['Statistics'],
        responses: [new OA\Response(response: 200, description: Controller::OA_DESC_SUCCESS, content: new OA\JsonContent(ref: H3FocusDto::class))]
    )]
    public function focus(): H3FocusDto
    {
        return $this->h3CellController->getFocus($this->auth->user()->id);
    }
}
