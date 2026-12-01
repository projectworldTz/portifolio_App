<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Privacy-conscious, first-party analytics.
 *
 * Visitors are identified only by random anonymous IDs generated in the
 * browser. No IP addresses, names, emails or form contents are stored.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('analytics_page_views', function (Blueprint $table) {
            $table->id();
            $table->string('visitor_id', 64);
            $table->string('session_id', 64);
            $table->string('path', 255);
            $table->string('page_type', 40);
            $table->string('page_label', 160)->nullable();
            $table->string('referrer_host', 191)->nullable();
            $table->string('referrer_type', 20)->default('direct');
            $table->string('device', 20)->default('desktop');
            $table->string('browser', 40)->nullable();
            $table->string('os', 40)->nullable();
            $table->string('country', 2)->nullable();
            $table->boolean('is_session_start')->default(false);
            $table->unsignedInteger('engaged_seconds')->default(0);
            $table->timestamp('created_at')->useCurrent();

            $table->index('created_at');
            $table->index(['visitor_id', 'created_at']);
            $table->index(['session_id', 'created_at']);
            $table->index(['page_type', 'created_at']);
            $table->index(['is_session_start', 'created_at']);
        });

        Schema::create('analytics_events', function (Blueprint $table) {
            $table->id();
            $table->string('visitor_id', 64);
            $table->string('session_id', 64);
            $table->string('name', 40);
            $table->string('label', 160)->nullable();
            $table->string('path', 255)->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['name', 'created_at']);
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('analytics_events');
        Schema::dropIfExists('analytics_page_views');
    }
};
