<?php

namespace App\Http\Resources;

use App\Traits\JsonResponseObject;
use OpenApi\Attributes as OA;

#[OA\Schema(
    schema: 'H3CellsDto',
    description: 'H3 cells a user has visited',
    required: ['cells'],
    type: 'object'
)]
class H3CellsDto
{
    use JsonResponseObject;

    public function __construct(
        #[OA\Property('cells', description: 'H3 indexes as hex strings, covered by a waypoint, location post or transport post route', type: 'array', items: new OA\Items(type: 'string'))]
        public array $cells,
    ) {}
}
