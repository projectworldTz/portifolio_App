<?php

namespace App\Http\Controllers;

use App\Enums\PublishStatus;
use App\Models\Product;
use App\Models\Project;
use Illuminate\Http\Response;

/**
 * Public XML sitemap for search engines. Lists only indexable public pages:
 * static marketing pages plus published project and product detail pages.
 * Admin, login, API and the printable CV are deliberately left out.
 */
class SitemapController extends Controller
{
    public function show(): Response
    {
        $base = rtrim(env('SITE_URL', 'https://projectworldtz.com'), '/');

        $urls = [
            ['loc' => '/', 'priority' => '1.0', 'lastmod' => null],
            ['loc' => '/services/', 'priority' => '0.9', 'lastmod' => null],
            ['loc' => '/projects/', 'priority' => '0.8', 'lastmod' => null],
            ['loc' => '/products/', 'priority' => '0.8', 'lastmod' => null],
            ['loc' => '/about/', 'priority' => '0.7', 'lastmod' => null],
            ['loc' => '/contact/', 'priority' => '0.7', 'lastmod' => null],
        ];

        Project::query()
            ->where('status', PublishStatus::Published->value)
            ->get(['slug', 'updated_at'])
            ->each(fn (Project $project) => $urls[] = [
                'loc' => '/projects/'.$project->slug.'/',
                'priority' => '0.7',
                'lastmod' => $project->updated_at,
            ]);

        Product::query()
            ->where('status', PublishStatus::Published->value)
            ->get(['slug', 'updated_at'])
            ->each(fn (Product $product) => $urls[] = [
                'loc' => '/products/'.$product->slug.'/',
                'priority' => '0.7',
                'lastmod' => $product->updated_at,
            ]);

        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n"
            .'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n";

        foreach ($urls as $url) {
            $xml .= "  <url>\n"
                .'    <loc>'.htmlspecialchars($base.$url['loc'], ENT_XML1).'</loc>'."\n";
            if ($url['lastmod']) {
                $xml .= '    <lastmod>'.$url['lastmod']->toAtomString().'</lastmod>'."\n";
            }
            $xml .= '    <priority>'.$url['priority'].'</priority>'."\n  </url>\n";
        }

        $xml .= "</urlset>\n";

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }
}
