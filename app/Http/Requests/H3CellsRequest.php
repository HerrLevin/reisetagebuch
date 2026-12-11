<?php

namespace App\Http\Requests;

use App\Services\H3;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

/**
 * @property int|null $resolution
 * @property string[]|null $within
 */
class H3CellsRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'resolution' => ['nullable', 'integer', 'between:0,'.H3::RESOLUTION],
            'within' => ['nullable', 'array', 'max:500'],
            'within.*' => ['string', 'regex:/^[0-9a-f]{15}$/'],
        ];
    }
}
