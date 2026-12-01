<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AnalyticsPageView extends Model
{
    public const UPDATED_AT = null;

    protected $fillable = [
        'visitor_id',
        'session_id',
        'path',
        'page_type',
        'page_label',
        'referrer_host',
        'referrer_type',
        'device',
        'browser',
        'os',
        'country',
        'is_session_start',
        'engaged_seconds',
    ];

    protected function casts(): array
    {
        return [
            'is_session_start' => 'boolean',
            'engaged_seconds' => 'integer',
            'created_at' => 'datetime',
        ];
    }
}
