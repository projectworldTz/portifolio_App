<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AnalyticsEvent extends Model
{
    public const UPDATED_AT = null;

    /** Event names the public site is allowed to record. */
    public const NAMES = [
        'cv_download',
        'contact_click',
        'whatsapp_click',
        'github_click',
        'email_click',
        'demo_click',
        'section_view',
        'contact_submit',
    ];

    protected $fillable = [
        'visitor_id',
        'session_id',
        'name',
        'label',
        'path',
    ];

    protected function casts(): array
    {
        return [
            'created_at' => 'datetime',
        ];
    }
}
