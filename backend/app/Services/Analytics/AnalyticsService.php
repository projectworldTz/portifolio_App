<?php

namespace App\Services\Analytics;

use App\Models\AnalyticsEvent;
use App\Models\AnalyticsPageView;
use Carbon\CarbonImmutable;
use Carbon\CarbonPeriod;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;

/**
 * Records anonymous page views / events and aggregates them for the admin
 * dashboard. Aggregation happens in PHP on narrow column sets so the queries
 * stay portable across MySQL (local), PostgreSQL (production) and SQLite (tests).
 */
class AnalyticsService
{
    public const SUMMARY_CACHE_KEY = 'analytics:public-summary';

    private const MAX_ENGAGED_SECONDS = 1800;

    public function __construct(private TrafficClassifier $classifier) {}

    /**
     * @param  array{visitor_id: string, session_id: string, path: string, page_type: string, page_label?: ?string, referrer?: ?string, new_session?: bool}  $data
     */
    public function recordPageView(array $data, string $userAgent, array $headers, ?string $siteHost): ?AnalyticsPageView
    {
        if ($this->classifier->isBot($userAgent)) {
            return null;
        }

        $isSessionStart = (bool) ($data['new_session'] ?? false);
        $referrer = $isSessionStart
            ? $this->classifier->referrer($data['referrer'] ?? null, $siteHost)
            : ['type' => 'internal', 'host' => null];

        return AnalyticsPageView::create([
            'visitor_id' => $data['visitor_id'],
            'session_id' => $data['session_id'],
            'path' => mb_substr($data['path'], 0, 255),
            'page_type' => $data['page_type'],
            'page_label' => isset($data['page_label']) ? mb_substr($data['page_label'], 0, 160) : null,
            'referrer_host' => $referrer['host'],
            'referrer_type' => $referrer['type'] === 'internal' && $isSessionStart ? 'direct' : $referrer['type'],
            'device' => $this->classifier->device($userAgent),
            'browser' => $this->classifier->browser($userAgent),
            'os' => $this->classifier->os($userAgent),
            'country' => $this->classifier->country($headers),
            'is_session_start' => $isSessionStart,
        ]);
    }

    public function recordEngagement(int $pageViewId, string $visitorId, int $seconds): void
    {
        $seconds = max(0, min($seconds, self::MAX_ENGAGED_SECONDS));

        AnalyticsPageView::query()
            ->whereKey($pageViewId)
            ->where('visitor_id', $visitorId)
            ->where('engaged_seconds', '<', $seconds)
            ->update(['engaged_seconds' => $seconds]);
    }

    /**
     * @param  array{visitor_id: string, session_id: string, name: string, label?: ?string, path?: ?string}  $data
     */
    public function recordEvent(array $data, string $userAgent): ?AnalyticsEvent
    {
        if ($this->classifier->isBot($userAgent)) {
            return null;
        }

        // A section is only counted once per session, however often it scrolls into view.
        if ($data['name'] === 'section_view') {
            $exists = AnalyticsEvent::query()
                ->where('session_id', $data['session_id'])
                ->where('name', 'section_view')
                ->where('label', $data['label'] ?? null)
                ->exists();

            if ($exists) {
                return null;
            }
        }

        return AnalyticsEvent::create([
            'visitor_id' => $data['visitor_id'],
            'session_id' => $data['session_id'],
            'name' => $data['name'],
            'label' => isset($data['label']) ? mb_substr($data['label'], 0, 160) : null,
            'path' => isset($data['path']) ? mb_substr($data['path'], 0, 255) : null,
        ]);
    }

    /**
     * Small, cached, non-sensitive totals for the public footer.
     *
     * @return array{total_visits: int, unique_visitors: int}
     */
    public function publicSummary(): array
    {
        return Cache::remember(self::SUMMARY_CACHE_KEY, now()->addMinutes(10), fn () => [
            'total_visits' => AnalyticsPageView::query()->distinct()->count('session_id'),
            'unique_visitors' => AnalyticsPageView::query()->distinct()->count('visitor_id'),
        ]);
    }

    public function dashboard(CarbonImmutable $from, CarbonImmutable $to, string $timezone): array
    {
        $now = CarbonImmutable::now($timezone);
        $fromUtc = $from->startOfDay()->setTimezone(config('app.timezone'));
        $toUtc = $to->endOfDay()->setTimezone(config('app.timezone'));

        $views = AnalyticsPageView::query()
            ->whereBetween('created_at', [$fromUtc, $toUtc])
            ->get(['visitor_id', 'session_id', 'path', 'page_type', 'page_label', 'referrer_host', 'referrer_type',
                'device', 'browser', 'os', 'country', 'is_session_start', 'engaged_seconds', 'created_at']);

        $events = AnalyticsEvent::query()
            ->whereBetween('created_at', [$fromUtc, $toUtc])
            ->get(['name', 'label', 'session_id']);

        $sessionStarts = $this->sessionStarts($views);
        $periodDays = $from->startOfDay()->diffInDays($to->startOfDay()) + 1;
        $previousFrom = $from->subDays($periodDays)->startOfDay()->setTimezone(config('app.timezone'));
        $previousTo = $from->subDay()->endOfDay()->setTimezone(config('app.timezone'));
        $previousVisits = AnalyticsPageView::query()
            ->whereBetween('created_at', [$previousFrom, $previousTo])
            ->distinct()
            ->count('session_id');

        $visits = $views->pluck('session_id')->unique()->count();
        $engagedBySession = $views->groupBy('session_id')->map(fn (Collection $rows) => $rows->sum('engaged_seconds'))->filter();

        return [
            'range' => [
                'from' => $from->toDateString(),
                'to' => $to->toDateString(),
                'timezone' => $timezone,
            ],
            'overview' => [
                'total_visits' => AnalyticsPageView::query()->distinct()->count('session_id'),
                'unique_visitors' => AnalyticsPageView::query()->distinct()->count('visitor_id'),
                'total_page_views' => AnalyticsPageView::query()->count(),
                'today' => $this->visitsSince($now->startOfDay()),
                'this_week' => $this->visitsSince($now->startOfWeek()),
                'this_month' => $this->visitsSince($now->startOfMonth()),
            ],
            'period' => [
                'visits' => $visits,
                'unique_visitors' => $views->pluck('visitor_id')->unique()->count(),
                'page_views' => $views->count(),
                'returning_visitors' => $this->returningVisitors($fromUtc, $toUtc),
                'previous_visits' => $previousVisits,
                'growth_percent' => $previousVisits > 0 ? round((($visits - $previousVisits) / $previousVisits) * 100, 1) : null,
                'avg_engagement_seconds' => $engagedBySession->isEmpty() ? null : (int) round($engagedBySession->avg()),
                'pages_per_visit' => $visits > 0 ? round($views->count() / $visits, 2) : 0,
            ],
            'daily' => $this->dailySeries($views, $from, $to, $timezone),
            'devices' => $this->breakdown($sessionStarts, 'device'),
            'browsers' => $this->breakdown($sessionStarts, 'browser'),
            'operating_systems' => $this->breakdown($sessionStarts, 'os'),
            'countries' => $this->breakdown($sessionStarts, 'country', 'Unknown'),
            'sources' => $this->breakdown($sessionStarts, 'referrer_type'),
            'referrers' => $this->breakdown($sessionStarts->whereNotNull('referrer_host'), 'referrer_host', null, 10),
            'page_types' => $this->breakdown($views, 'page_type'),
            'top_pages' => $this->breakdown($views, 'path', null, 10),
            'top_projects' => $this->breakdown($views->where('page_type', 'project')->whereNotNull('page_label'), 'page_label', null, 10),
            'sections' => $this->breakdown($events->where('name', 'section_view'), 'label', null, 12),
            'events' => collect(AnalyticsEvent::NAMES)
                ->reject(fn ($name) => $name === 'section_view')
                ->mapWithKeys(fn ($name) => [$name => $events->where('name', $name)->count()])
                ->all(),
        ];
    }

    /** Each visit's first recorded page view carries its source/device data. */
    private function sessionStarts(Collection $views): Collection
    {
        return $views->sortBy('created_at')
            ->groupBy('session_id')
            ->map(fn (Collection $rows) => $rows->firstWhere('is_session_start', true) ?? $rows->first())
            ->values();
    }

    private function visitsSince(CarbonImmutable $start): int
    {
        return AnalyticsPageView::query()
            ->where('created_at', '>=', $start->setTimezone(config('app.timezone')))
            ->distinct()
            ->count('session_id');
    }

    /** Visitors active in the range who have made more than one visit in total. */
    private function returningVisitors(CarbonImmutable $fromUtc, CarbonImmutable $toUtc): int
    {
        return AnalyticsPageView::query()
            ->whereIn('visitor_id', fn ($query) => $query->select('visitor_id')
                ->from('analytics_page_views')
                ->whereBetween('created_at', [$fromUtc, $toUtc]))
            ->select('visitor_id')
            ->groupBy('visitor_id')
            ->havingRaw('COUNT(DISTINCT session_id) > 1')
            ->get()
            ->count();
    }

    private function dailySeries(Collection $views, CarbonImmutable $from, CarbonImmutable $to, string $timezone): array
    {
        $byDay = $views->groupBy(fn ($view) => $view->created_at->copy()->setTimezone($timezone)->toDateString());

        return collect(CarbonPeriod::create($from->startOfDay(), $to->startOfDay()))
            ->map(function ($day) use ($byDay) {
                $rows = $byDay->get($day->toDateString(), collect());

                return [
                    'date' => $day->toDateString(),
                    'visits' => $rows->pluck('session_id')->unique()->count(),
                    'visitors' => $rows->pluck('visitor_id')->unique()->count(),
                    'page_views' => $rows->count(),
                ];
            })
            ->values()
            ->all();
    }

    /**
     * @return list<array{label: string, value: int}>
     */
    private function breakdown(Collection $rows, string $field, ?string $nullLabel = null, ?int $limit = null): array
    {
        $result = $rows
            ->groupBy(fn ($row) => $row->{$field} ?? $nullLabel ?? 'Unknown')
            ->map(fn (Collection $group, $label) => ['label' => (string) $label, 'value' => $group->count()])
            ->sortByDesc('value')
            ->values();

        return ($limit ? $result->take($limit) : $result)->all();
    }
}
