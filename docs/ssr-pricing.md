# Server-rendered regional pricing

The service page uses BASE_URL from src/util/api.js:
https://www.w3era.com/api/. No separate API_BASE environment setting or
hardcoded backend IP is used. Package data is fetched once on the Next.js server
and rendered directly into HTML, including every expandable section.

## Production contract

The Nginx team confirmed that requests through the public API hostname from the
production Next.js machine are trusted for visitor-IP forwarding. That configuration
must be deployed. Ingress Nginx must overwrite X-Real-IP with the actual visitor
address, and the Next.js listener must not be exposed directly to untrusted clients.

Next.js reads a validated X-Real-IP, falling back to the first X-Forwarded-For
address. It forwards only one address as X-Forwarded-For. It does not forward
country headers, cookies, or an entire IP chain.

The API resolves the country and returns converted price strings and currency
metadata. Both the JSON currency block and the existing X-Currency response
header are supported. The frontend displays prices as-is. Unknown locations use the backend's
USD default; a valid INR response is not rejected just because an incoming visitor
header was absent. Local previews call the same public API, but that server may
ignore forwarded IPs from an untrusted developer computer and select currency
from the developer connection instead. Production trust cannot be validated by
changing headers on a laptop.

## Caching and failures

The personalized fetch uses cache: no-store with a 35-second timeout. The service
page is dynamically rendered with revalidate = 0. Reverse proxies/CDNs must
respect its private/no-store response. Other explicit content caches remain.

Missing country is different from API failure. An outage, malformed response, or
missing both forms of currency metadata must not cause fabricated prices or another visitor's
pricing to be reused. API 404s retain Next.js not-found behavior.

## Rendering and validation

Native details/summary preserves expandable sections without JavaScript. The
same table uses the existing colors and responsive horizontal scrolling. Native
open/close replaces the former JavaScript animation. There is no mandatory
browser pricing refetch and no duplicate fallback table.

Run:
- npx playwright test tests/pricing.spec.mjs --workers=1 --reporter=list
- npm run build

The tests exercise the real SSR helper and table with controlled responses. Only
the test transport redirects the public API request to a local HTTP stand-in;
application code always uses BASE_URL. USD fixtures come from the user's supplied
API response; INR mapping is controlled test data, not real geolocation.

Before release, check India/US visitors on the actual production host, initial HTML
source, JavaScript-disabled desktop/mobile rendering, unknown-country fallback,
and cross-country cache isolation. Verify GSC URL Inspection after deployment.
