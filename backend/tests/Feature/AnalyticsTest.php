<?php

namespace Tests\Feature;

use App\Models\AnalyticsEvent;
use App\Models\AnalyticsPageView;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Tests\TestCase;

class AnalyticsTest extends TestCase
{
    use RefreshDatabase;

    private const BROWSER_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

    private const MOBILE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

    private function pageView(array $overrides = [], string $ua = self::BROWSER_UA)
    {
        return $this->withHeaders(['User-Agent' => $ua])->postJson('/api/analytics/pageview', array_merge([
            'visitor_id' => 'visitor-aaaa-1111',
            'session_id' => 'session-aaaa-1111',
            'path' => '/',
            'page_type' => 'home',
            'new_session' => true,
            'referrer' => 'https://www.google.com/search?q=kelvin',
        ], $overrides));
    }

    public function test_page_view_is_recorded_with_classified_metadata(): void
    {
        $this->pageView([], self::MOBILE_UA)->assertCreated()->assertJsonStructure(['id']);

        $view = AnalyticsPageView::firstOrFail();
        $this->assertSame('mobile', $view->device);
        $this->assertSame('Safari', $view->browser);
        $this->assertSame('iOS', $view->os);
        $this->assertSame('search', $view->referrer_type);
        $this->assertSame('Google', $view->referrer_host);
    }

    public function test_bots_are_ignored(): void
    {
        $this->pageView([], 'Googlebot/2.1 (+http://www.google.com/bot.html)')->assertAccepted();
        $this->pageView([], 'HeadlessChrome/120.0')->assertAccepted();

        $this->assertSame(0, AnalyticsPageView::count());
    }

    public function test_admin_paths_and_invalid_payloads_are_rejected(): void
    {
        $this->pageView(['path' => '/admin/settings'])->assertUnprocessable();
        $this->pageView(['visitor_id' => 'bad id with spaces'])->assertUnprocessable();
        $this->pageView(['page_type' => 'nope'])->assertUnprocessable();

        $this->withHeaders(['User-Agent' => self::BROWSER_UA])->postJson('/api/analytics/event', [
            'visitor_id' => 'visitor-aaaa-1111',
            'session_id' => 'session-aaaa-1111',
            'name' => 'drop_tables',
        ])->assertUnprocessable();
    }

    public function test_refreshes_do_not_inflate_visits_or_unique_visitors(): void
    {
        // Same visitor + same session reloading three times = 1 visit, 1 visitor, 3 page views.
        $this->pageView();
        $this->pageView(['new_session' => false]);
        $this->pageView(['new_session' => false]);
        // Same visitor returning in a new session.
        $this->pageView(['session_id' => 'session-aaaa-2222', 'referrer' => null]);
        // A second visitor.
        $this->pageView(['visitor_id' => 'visitor-bbbb-2222', 'session_id' => 'session-bbbb-1111', 'referrer' => 'https://www.linkedin.com/feed']);

        Cache::forget('analytics:public-summary');
        $this->getJson('/api/analytics/summary')
            ->assertOk()
            ->assertExactJson(['total_visits' => 3, 'unique_visitors' => 2]);
    }

    public function test_section_views_are_counted_once_per_session(): void
    {
        $payload = [
            'visitor_id' => 'visitor-aaaa-1111',
            'session_id' => 'session-aaaa-1111',
            'name' => 'section_view',
            'label' => 'experience',
        ];

        $this->withHeaders(['User-Agent' => self::BROWSER_UA])->postJson('/api/analytics/event', $payload)->assertNoContent();
        $this->withHeaders(['User-Agent' => self::BROWSER_UA])->postJson('/api/analytics/event', $payload)->assertNoContent();
        $this->withHeaders(['User-Agent' => self::BROWSER_UA])->postJson('/api/analytics/event', [...$payload, 'name' => 'cv_download', 'label' => null])->assertNoContent();

        $this->assertSame(1, AnalyticsEvent::where('name', 'section_view')->count());
        $this->assertSame(1, AnalyticsEvent::where('name', 'cv_download')->count());
    }

    public function test_engagement_only_updates_the_owning_visitors_page_view(): void
    {
        $id = $this->pageView()->json('id');

        $this->postJson('/api/analytics/engagement', ['id' => $id, 'visitor_id' => 'someone-else-999', 'seconds' => 50])->assertNoContent();
        $this->assertSame(0, AnalyticsPageView::find($id)->engaged_seconds);

        $this->postJson('/api/analytics/engagement', ['id' => $id, 'visitor_id' => 'visitor-aaaa-1111', 'seconds' => 99999])->assertUnprocessable();
        $this->postJson('/api/analytics/engagement', ['id' => $id, 'visitor_id' => 'visitor-aaaa-1111', 'seconds' => 42])->assertNoContent();
        $this->assertSame(42, AnalyticsPageView::find($id)->engaged_seconds);
    }

    public function test_dashboard_requires_authentication(): void
    {
        $this->getJson('/api/analytics/dashboard')->assertUnauthorized();
    }

    public function test_dashboard_returns_real_aggregates_for_admin(): void
    {
        $this->pageView();
        $this->pageView(['new_session' => false, 'path' => '/projects/schoolhub', 'page_type' => 'project', 'page_label' => 'SchoolHub']);
        $this->pageView(['session_id' => 'session-aaaa-2222', 'referrer' => null]);
        $this->pageView(['visitor_id' => 'visitor-bbbb-2222', 'session_id' => 'session-bbbb-1111', 'referrer' => 'https://www.linkedin.com/feed'], self::MOBILE_UA);
        $this->withHeaders(['User-Agent' => self::BROWSER_UA])->postJson('/api/analytics/event', [
            'visitor_id' => 'visitor-aaaa-1111', 'session_id' => 'session-aaaa-1111', 'name' => 'whatsapp_click',
        ]);

        $user = User::factory()->create();

        $response = $this->actingAs($user, 'sanctum')->getJson('/api/analytics/dashboard')->assertOk();

        $response->assertJsonPath('overview.total_visits', 3)
            ->assertJsonPath('overview.unique_visitors', 2)
            ->assertJsonPath('overview.total_page_views', 4)
            ->assertJsonPath('overview.today', 3)
            ->assertJsonPath('period.returning_visitors', 1)
            ->assertJsonPath('events.whatsapp_click', 1)
            ->assertJsonPath('top_projects.0.label', 'SchoolHub')
            ->assertJsonCount(30, 'daily');

        $sources = collect($response->json('sources'))->pluck('value', 'label');
        $this->assertSame(1, $sources['search']);
        $this->assertSame(1, $sources['direct']);
        $this->assertSame(1, $sources['social']);

        $devices = collect($response->json('devices'))->pluck('value', 'label');
        $this->assertSame(2, $devices['desktop']);
        $this->assertSame(1, $devices['mobile']);
    }
}
