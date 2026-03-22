<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into the DevFest event discovery platform. Here is a summary of every change made:

- **`instrumentation-client.ts`**: Updated the existing PostHog init to use the `/ingest` reverse proxy as `api_host`, set `ui_host` to `https://us.posthog.com`, enabled `capture_exceptions: true` for automatic error tracking, and added `debug` mode for development. Removed the duplicate init that existed in `providers.tsx`.
- **`next.config.ts`**: Added reverse proxy rewrites for `/ingest/static/:path*` and `/ingest/:path*` so PostHog requests route through Next.js (improving reliability and reducing ad-blocker interference). Also set `skipTrailingSlashRedirect: true`.
- **`app/providers.tsx`**: Removed the conflicting `posthog.init()` useEffect and the old `PostHogPageView` component (which manually captured `$pageview` via useEffect). Pageviews are now handled automatically by posthog-js. The file now just provides a thin `PHProvider` context wrapper.
- **`app/ExploreBtn.tsx`**: Added `posthog.capture('explore_events_clicked')` to the button's `onClick`, replacing the previous `console.log('CLICK')`.
- **`components/EventCard.tsx`**: Added `'use client'` directive and `posthog.capture('event_card_clicked', { title, slug, location, date })` to the `Link`'s `onClick` so each card click is tracked with contextual event metadata.
- **`components/Navbar.tsx`**: Added `'use client'` directive and `posthog.capture('navbar_link_clicked', { link: '...' })` to each navigation link so we can see which nav items users engage with.

| Event | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the "Explore Events" CTA button — top of the engagement funnel | `app/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on a specific event card (includes title, slug, location, date) | `components/EventCard.tsx` |
| `navbar_link_clicked` | User clicks a navigation link in the top navbar (includes link name) | `components/Navbar.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics dashboard](https://us.posthog.com/project/351939/dashboard/1385862)
- [Explore Events Clicks (Daily)](https://us.posthog.com/project/351939/insights/EuNfIpGc)
- [Event Card Clicks (Daily)](https://us.posthog.com/project/351939/insights/0laPWiJE)
- [Homepage to Event Card Conversion Funnel](https://us.posthog.com/project/351939/insights/2SHO2iTV)
- [Navbar Navigation Clicks by Link](https://us.posthog.com/project/351939/insights/MXqrgYk7)

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
