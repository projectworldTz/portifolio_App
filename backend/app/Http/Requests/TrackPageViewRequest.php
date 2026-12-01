<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TrackPageViewRequest extends FormRequest
{
    public const PAGE_TYPES = ['home', 'about', 'projects', 'project', 'services', 'contact', 'cv', 'products', 'product', 'other'];

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'visitor_id' => ['required', 'string', 'regex:/^[A-Za-z0-9-]{8,64}$/'],
            'session_id' => ['required', 'string', 'regex:/^[A-Za-z0-9-]{8,64}$/'],
            'path' => ['required', 'string', 'max:255', 'starts_with:/', 'not_regex:/^\/admin/'],
            'page_type' => ['required', 'string', 'in:'.implode(',', self::PAGE_TYPES)],
            'page_label' => ['nullable', 'string', 'max:160'],
            'referrer' => ['nullable', 'string', 'max:1000'],
            'new_session' => ['sometimes', 'boolean'],
        ];
    }
}
