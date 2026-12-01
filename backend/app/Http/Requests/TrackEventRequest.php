<?php

namespace App\Http\Requests;

use App\Models\AnalyticsEvent;
use Illuminate\Foundation\Http\FormRequest;

class TrackEventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'visitor_id' => ['required', 'string', 'regex:/^[A-Za-z0-9-]{8,64}$/'],
            'session_id' => ['required', 'string', 'regex:/^[A-Za-z0-9-]{8,64}$/'],
            'name' => ['required', 'string', 'in:'.implode(',', AnalyticsEvent::NAMES)],
            'label' => ['nullable', 'string', 'max:160'],
            'path' => ['nullable', 'string', 'max:255'],
        ];
    }
}
