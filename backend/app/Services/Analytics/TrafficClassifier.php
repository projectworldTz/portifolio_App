<?php

namespace App\Services\Analytics;

/**
 * Turns raw request metadata (user agent, referrer) into coarse, non-identifying
 * categories. Deliberately simple: we only need buckets, not fingerprints.
 */
class TrafficClassifier
{
    private const BOT_PATTERN = '/bot|crawl|spider|slurp|mediapartners|facebookexternalhit|embedly|quora link preview|'
        .'whatsapp|telegrambot|discordbot|preview|headless|phantomjs|puppeteer|playwright|selenium|lighthouse|'
        .'pagespeed|gtmetrix|pingdom|uptime|monitor|curl|wget|python-requests|python-urllib|httpclient|'
        .'okhttp|axios|go-http-client|java\/|libwww|scrapy|node-fetch|postman/i';

    private const SEARCH_ENGINES = [
        'google.' => 'Google',
        'bing.com' => 'Bing',
        'duckduckgo.com' => 'DuckDuckGo',
        'yahoo.' => 'Yahoo',
        'yandex.' => 'Yandex',
        'baidu.com' => 'Baidu',
        'ecosia.org' => 'Ecosia',
        'search.brave.com' => 'Brave Search',
    ];

    private const SOCIAL_NETWORKS = [
        'linkedin.com' => 'LinkedIn',
        'lnkd.in' => 'LinkedIn',
        'facebook.com' => 'Facebook',
        'fb.com' => 'Facebook',
        'instagram.com' => 'Instagram',
        't.co' => 'X (Twitter)',
        'twitter.com' => 'X (Twitter)',
        'x.com' => 'X (Twitter)',
        'whatsapp.com' => 'WhatsApp',
        'wa.me' => 'WhatsApp',
        'youtube.com' => 'YouTube',
        'tiktok.com' => 'TikTok',
        'github.com' => 'GitHub',
        'reddit.com' => 'Reddit',
        't.me' => 'Telegram',
    ];

    public function isBot(?string $userAgent): bool
    {
        if ($userAgent === null || trim($userAgent) === '') {
            return true;
        }

        return (bool) preg_match(self::BOT_PATTERN, $userAgent);
    }

    public function device(string $userAgent): string
    {
        if (preg_match('/ipad|tablet|playbook|silk|kindle|(android(?!.*mobile))/i', $userAgent)) {
            return 'tablet';
        }

        if (preg_match('/mobi|iphone|ipod|android|blackberry|opera mini|iemobile|windows phone/i', $userAgent)) {
            return 'mobile';
        }

        return 'desktop';
    }

    public function browser(string $userAgent): string
    {
        return match (true) {
            (bool) preg_match('/edg(e|a|ios)?\//i', $userAgent) => 'Edge',
            (bool) preg_match('/opr\/|opera/i', $userAgent) => 'Opera',
            (bool) preg_match('/samsungbrowser/i', $userAgent) => 'Samsung Internet',
            (bool) preg_match('/firefox|fxios/i', $userAgent) => 'Firefox',
            (bool) preg_match('/chrome|crios|chromium/i', $userAgent) => 'Chrome',
            (bool) preg_match('/safari/i', $userAgent) => 'Safari',
            default => 'Other',
        };
    }

    public function os(string $userAgent): string
    {
        return match (true) {
            (bool) preg_match('/windows/i', $userAgent) => 'Windows',
            (bool) preg_match('/iphone|ipad|ipod/i', $userAgent) => 'iOS',
            (bool) preg_match('/android/i', $userAgent) => 'Android',
            (bool) preg_match('/mac os x|macintosh/i', $userAgent) => 'macOS',
            (bool) preg_match('/cros/i', $userAgent) => 'ChromeOS',
            (bool) preg_match('/linux/i', $userAgent) => 'Linux',
            default => 'Other',
        };
    }

    /**
     * @return array{type: string, host: ?string}
     */
    public function referrer(?string $referrer, ?string $siteHost): array
    {
        $host = $referrer ? parse_url($referrer, PHP_URL_HOST) : null;

        if (! is_string($host) || $host === '') {
            return ['type' => 'direct', 'host' => null];
        }

        $host = strtolower(preg_replace('/^www\./i', '', $host));

        if ($siteHost !== null && $host === strtolower(preg_replace('/^www\./i', '', $siteHost))) {
            return ['type' => 'internal', 'host' => $host];
        }

        foreach (self::SEARCH_ENGINES as $needle => $name) {
            if (str_contains($host, $needle)) {
                return ['type' => 'search', 'host' => $name];
            }
        }

        foreach (self::SOCIAL_NETWORKS as $needle => $name) {
            if ($host === $needle || str_ends_with($host, '.'.$needle)) {
                return ['type' => 'social', 'host' => $name];
            }
        }

        return ['type' => 'external', 'host' => mb_substr($host, 0, 191)];
    }

    /**
     * Country is only taken from trusted edge/CDN headers. We never geolocate IPs.
     */
    public function country(array $headers): ?string
    {
        foreach (['cf-ipcountry', 'x-vercel-ip-country', 'cloudfront-viewer-country', 'x-country-code'] as $header) {
            $value = $headers[$header] ?? null;
            if (is_string($value) && preg_match('/^[A-Za-z]{2}$/', $value) && strtoupper($value) !== 'XX') {
                return strtoupper($value);
            }
        }

        return null;
    }
}
