<?php

namespace App\Http\Controllers;

use App\Http\Requests\TrackEventRequest;
use App\Http\Requests\TrackPageViewRequest;
use App\Services\Analytics\AnalyticsService;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Throwable;

class AnalyticsController extends Controller
{
    private const MAX_RANGE_DAYS = 366;

    public function __construct(private AnalyticsService $analytics) {}

    /** Public: record an anonymous page view. */
    public function pageView(TrackPageViewRequest $request): JsonResponse
    {
        $headers = collect($request->headers->all())->map(fn ($values) => $values[0] ?? null)->all();
        $siteHost = parse_url((string) config('app.url'), PHP_URL_HOST) ?: $request->getHost();

        $view = $this->analytics->recordPageView(
            $request->validated(),
            (string) $request->userAgent(),
            $headers,
            is_string($siteHost) ? $siteHost : null,
        );

        return response()->json(['id' => $view?->id], $view ? Response::HTTP_CREATED : Response::HTTP_ACCEPTED);
    }

    /** Public: update how long a page was actively viewed. */
    public function engagement(Request $request): Response
    {
        $data = $request->validate([
            'id' => ['required', 'integer', 'min:1'],
            'visitor_id' => ['required', 'string', 'regex:/^[A-Za-z0-9-]{8,64}$/'],
            'seconds' => ['required', 'integer', 'min:0', 'max:86400'],
        ]);

        $this->analytics->recordEngagement($data['id'], $data['visitor_id'], $data['seconds']);

        return response()->noContent();
    }

    /** Public: record an interaction (CV download, WhatsApp click, ...). */
    public function event(TrackEventRequest $request): Response
    {
        $this->analytics->recordEvent($request->validated(), (string) $request->userAgent());

        return response()->noContent();
    }

    /** Public: aggregate totals for the footer counter. */
    public function summary(): JsonResponse
    {
        return response()->json($this->analytics->publicSummary())
            ->header('Cache-Control', 'public, max-age=300');
    }

    /** Admin only: full dashboard data. */
    public function dashboard(Request $request): JsonResponse
    {
        $data = $request->validate([
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d'],
            'timezone' => ['nullable', 'string', 'max:64'],
        ]);

        $timezone = $this->resolveTimezone($data['timezone'] ?? null);
        $to = isset($data['to']) ? CarbonImmutable::parse($data['to'], $timezone) : CarbonImmutable::now($timezone);
        $from = isset($data['from']) ? CarbonImmutable::parse($data['from'], $timezone) : $to->subDays(29);

        if ($from->greaterThan($to)) {
            [$from, $to] = [$to, $from];
        }

        if ($from->diffInDays($to) > self::MAX_RANGE_DAYS) {
            $from = $to->subDays(self::MAX_RANGE_DAYS);
        }

        return response()->json($this->analytics->dashboard($from, $to, $timezone));
    }

    private function resolveTimezone(?string $timezone): string
    {
        $fallback = (string) config('app.analytics_timezone', 'Africa/Dar_es_Salaam');

        if (! $timezone) {
            return $fallback;
        }

        try {
            new \DateTimeZone($timezone);

            return $timezone;
        } catch (Throwable) {
            return $fallback;
        }
    }
}
