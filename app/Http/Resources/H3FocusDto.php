<?php

namespace App\Http\Resources;

use App\Traits\JsonResponseObject;
use OpenApi\Attributes as OA;

#[OA\Schema(
    schema: 'H3FocusDto',
    description: 'Region a user has visited most',
    required: ['cell'],
    type: 'object'
)]
class H3FocusDto
{
    use JsonResponseObject;

    public function __construct(
        #[OA\Property('cell', description: 'Resolution 4 H3 index (hex) containing the most visited cells, null if nothing was visited yet', type: 'string', nullable: true)]
        public ?string $cell,
    ) {}
}
