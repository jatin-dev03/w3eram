import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

function getRedirectUrl(request: NextRequest, destination: string, search: string) {
    const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
    const host = forwardedHost || request.headers.get('host') || request.nextUrl.host;
    const isLocal = host.includes('localhost') || host.startsWith('127.0.0.1');
    const protocol = isLocal ? request.nextUrl.protocol.replace(':', '') : 'https';
    const redirectHost = isLocal ? host : 'www.w3era.com';

    const redirectUrl = new URL(destination, `${protocol}://${redirectHost}`);

    if (search) {
        redirectUrl.search = search;
    }

    return redirectUrl;
}

// Simple redirect map for exact matches - most common redirects
const exactRedirects = new Map([
    // Service redirects
    ['/web-stories/', '/blog/'],
    ['/seo/services/reseller-seo/', '/seo/services/white-label-seo/'],
    ['/google-shopping-ads/', '/sem/services/google-shopping-ads/'],
    ['/google-ads-services/', '/sem/services/google-ads-services/'],
    ['/online-reputation-management/', '/sem/services/search-engine-reputation-management/'],
    ['/social-media-optimization', '/seo/services/off-page-seo/'],
    ['/social-media-marketing-services', '/google-ads-services/'],
    ['/facebook-advertising-services', '/google-ads-services/'],
    // ['/digital-marketing-services/', '/sem/services/'],
    ['/digital-marketing-company-in-jaipur/', '/sem/services/jaipur/'],
    ['/email-marketing-service/', '/email-marketing-services/'],
    ['/ppc-services/', '/google-ads-services/'],
    // ['/performance-marketing/', '/sem/services/google-ads-services/'],
    ['/app-store-optimization/', '/seo/pricing/seo-packages/'],
    ['/blog/google-analytics/google-analytics-for-beginners/', '/blog/google-analytics/introduction-to-google-analytics-4/'],
    ['/request-a-free-seo-analysis/', '/get-a-free-seo-audit/'],
    ['/blog/ppc/5-ppc-trends/', '/blog/ppc/essential-ppc-marketing-trends/'],
    ['/blog/ppc/5-ppc-trends-to-get-ready-for-in-2020/', '/blog/ppc/essential-ppc-marketing-trends/'],
    ['/web-stories/', '/blog/'],
    ['/blog/how-to-create-an-effective-seo-strategy-to-maximize-your-small-business/', '/blog/seo/how-to-create-an-effective-seo-strategy-to-maximize-your-small-business/'],
    ['/blog/seo/seo-2017-scoop-average-seo-pricing-quotient/', '/blog/seo/seo-pricing-guide/'],
    ['/authors/kanika-yadav/', '/authors/vikash-bharia/'],
    ['/blog/local-seo/seo-for-law-firms-in-san-diego-rank-in-local-pack-for-legal-keywords/', '/blog/local-seo/seo-for-law-firms-in-san-diego-rank-in-local-pack/'],
    ['/blog/local-seo/why-seo-is-game-changer-for-san-diego-boutique-owners/', '/blog/local-seo/seo-for-san-diego-boutique-owners/'],
    ['/seo-by-industry/tech/', '/seo/services/technology-seo/'],
    ['/blog/local-seo/why-local-seo-is-a-game-changer-for-hvac-contractors/', '/blog/local-seo/local-seo-for-hvac-plumbing-companies-indianapolis/'],
    ['/blog/local-seo/seo-for-san-diego-real-estate-agents-get-found-in-google-maps/', '/blog/local-seo/seo-for-san-diego-real-estate-agents/'],
    ['/blog/local-seo/how-san-diego-clinics-can-improve-appointment-bookings-with-seo/', '/blog/local-seo/seo-for-san-diego-clinics/'],
    ['/blog/local-seo/seo-for-tech-startups-in-san-diego-visibility-from-day-one/', '/blog/local-seo/seo-for-tech-startups-in-san-diego/'],
    ['/blog/seo/domain-authority-checker/', '/blog/seo/how-does-domain-authority-differ-from-page-authority/'],
    ['/blog/local-seo/how-much-should-san-diego-businesses-spend-on-seo/', '/blog/local-seo/seo-cost-for-san-diego-businesses/'],
    ['/blog/local-seo/how-to-choose-between-local-and-national-seo-services-in-usa/', '/blog/local-seo/local-vs-national-seo-services-usa/'],
    ['/seo/services/local-seo-london/', '/seo/services/london/'],
    ['/seo-by-industry/professional-services/', '/seo/services/retainer-seo/'],
    ['/blog/seo/seo-for-startups/', '/blog/seo/seo-for-indian-startups/'],
    ['/blog/seo/travel-seo-pricing-2025/', '/blog/seo/seo-pricing-for-travel-businesses/'],
    ['/blog/seo/seo-content-writing-tips/', '/blog/seo/seo-content-writing-tips-for-ranking/'],
    
    ['/seo-by-industry/real-estate/', '/seo/services/real-estate-seo/'],
    ['/blog/seo/estimate-missed-website-traffic-cookie-tracking/', '/'],
    ["/blog/seo/best-aeo-tool-tracking-ai-answer-rankings/","/blog/seo/answer-engine-optimization-for-high-visibility/"],
    ['/blog/others/urgent-cash-no-credit-history/', '/'],
    ['/blog/others/instant-loan-apps-philippines/', '/'],
    ['/ppc-services-packages/', '/sem/packages/ppc-services-packages/'],
    ['/conversion-rate-optimization/', '/performance-marketing/conversion-rate-optimization/'],
    ['/youtube-marketing-services/', '/sem/services/youtube-ads/'],



    ['/blog/technical-seo-checklist/', '/blog/seo/technical-seo-checklist/'],
    ['/blog/search-google-or-type-a-url/', '/blog/seo/search-google-or-type-a-url/'],
    ['/blog/path-exploration-report-in-ga4/', '/blog/google-analytics/path-exploration-report-in-ga4/'],
    ['/blog/on-page-seo-checklist/', '/blog/seo/on-page-seo-checklist/'],
    ['/portfolio/case-studies/chokhi-dhani-london-uk/', '/case-studies/chokhi-dhani-london-uk/'],
    ['/blog/free-seo-tools/', '/blog/seo/free-seo-tools/'],
    ['/blog/ai-content-optimization/', '/blog/artificial-intelligence/ai-content-optimization/'],
    ['/blog/free-form-report-in-ga4/', '/blog/google-analytics/free-form-report-in-ga4/'],
    ['/blog/structured-data-markup/', '/blog/seo/structured-data-markup/'],
    ['/blog/ai-voice-search-the-future-of-search/', '/blog/artificial-intelligence/ai-voice-search-the-future-of-search/'],
    ['/blog/domain-authority-checker/', '/blog/seo/how-does-domain-authority-differ-from-page-authority/'],
    ['/content-marketing-services-india/', '/seo/services/content-seo/'],
    ['/blog/seo-checklist-for-e-commerce-website/', '/blog/seo/seo-checklist-for-e-commerce-website/'],
    ['/blog/10-reasons-why-seo-is-important-for-web-design/', '/blog/seo/10-reasons-why-seo-is-important-for-web-design/'],
    ['/blog/what-is-alt-texts-definition-uses-writing-guide/', '/blog/seo/what-is-alt-texts-definition-uses-writing-guide/'],
    ['/blog/why-sitelinks-search-box-is-going-away/', '/blog/seo/why-sitelinks-search-box-is-going-away/'],
    ['/blog/15-ways-how-seo-can-help-your-business-grow/', '/blog/seo/15-ways-how-seo-can-help-your-business-grow/'],
    ['/blog/seo-trends-with-the-latest-seo-updates/', '/blog/seo/seo-trends-with-the-latest-seo-updates/'],
    ['/blog/sem/sem-strategies-for-eCommerce/', '/blog/sem/sem-strategies-for-ecommerce/'],
    ['/blog/seo/forum-posting-sites/','/blog/seo/forum-posting-sites-list/'],
    ['/blog/seo/phoenix-seo-checklist-local-business/','/blog/local-seo/phoenix-seo-checklist-local-business/'],

    // SEO service redirects
    ['/seo/services/private-label-seo/', '/seo/services/white-label-seo/'],
    ['/seo-services/', '/search-engine-optimization-services/'],
    ['/seo-service/', '/search-engine-optimization-services/'],
    ['/search-engine-optimization-services/', '/seo/services/'],
    ['/seo-company/', '/seo/company'],
    ['/seo-company-usa/', '/seo/company/usa'],
    ['/ecommerce-seo-packages','/seo/pricing/ecommerce-seo-packages/'],
    ['/small-business-seo-packages/','/seo/pricing/small-business-seo-packages/'],
    ['/mobile-seo-packages/','/seo/pricing/mobile-seo-packages/'],

    // Location-based SEO redirects
    ['/seo-services-usa/', '/seo/services/usa/'],
    ['/seo-services-newyork/', '/seo/services/newyork/'],
    ['/seo-services-san-diego/', '/seo/services/san-diego/'],
    ['/seo-company-delhi/', '/seo/company/delhi/'],
    ['/seo-company-gurgaon/', '/seo/company/gurgaon/'],
    ['/seo-company-jaipur/', '/seo/company/jaipur/'],
    ['/seo-company-noida/', '/seo/company/noida/'],
    ['/seo-company-mumbai/', '/seo/company/mumbai/'],
    ['/seo-company-in-usa/', '/seo/services/usa/'],
    ['/seo-company-in-delaware/', '/seo/services/delaware/'],
    ['/seo-company-los-angeles/', '/seo/services/los-angeles/'],
    ['/san-diego-seo-company/', '/seo/services/san-diego/'],
    ['/new-york-seo-company/', '/seo/services/newyork/'],
    ['/indianapolis-seo-company/', '/seo/services/indianapolis/'],
    ['/florida-seo-company/', '/seo/services/florida/'],
    ['/dallas-seo-services/', '/seo/services/dallas/'],
    ['/seo-services-phoenix/', '/seo/services/phoenix/'],
    ['/seo-services-indianapolis/', '/seo/services/indianapolis/'],
    ['/seo-company-india/', '/seo/company/india/'],
    ['/seo-company-in-pune/', '/seo/company/pune/'],
    ['/seo-company-in-mumbai/', '/seo/company/mumbai/'],
    ['/seo-company-in-jaipur/', '/seo/company/jaipur/'],
    ['/seo-company-in-gurgaon/', '/seo/company/gurgaon/'],
    ['/seo-company-in-delhi/', '/seo/company/delhi/'],
    ['/seo-company-in-noida/', '/seo/company/noida/'],
    ['/seo-company-bangalore/', '/seo/company/bangalore/'],
    ['/seo-company-pune/', '/seo/company/pune/'],
  



    // Specific SEO services
    ['/on-page-seo-services/', '/seo/services/on-page-seo/'],
    ['/on-page-seo/', '/seo/services/on-page-seo/'],
    ['/local-seo-services/', '/seo/services/local-seo/'],
    ['/website-speed-optimization/', '/seo/services/technical-seo/website-speed-optimization/'],
    ['/off-page-seo/', '/seo/services/off-page-seo/'],
    ['/small-business-seo-services/', '/seo/services/smb-seo/'],
    ['/enterprise-seo/', '/seo/services/enterprise-seo/'],
    ['/ecommerce-seo-services/', '/seo/services/ecommerce-seo/'],
    ['/mobile-seo-services/', '/seo/services/mobile-seo/'],
    ['/white-label-seo-services/', '/seo/services/white-label-seo/'],
    ['/seo-reseller-services/', '/seo/services/reseller-seo/'],
    ['/private-label-seo-services/', '/seo/services/private-label-seo/'],
    ['/app-store-optimization/', '/seo/services/aso/'],
    ['/link-building-services/', '/seo/services/link-building/'],
    ['/guest-posting-services/', '/seo/services/guest-posting/'],
    ['/website-analysis/', '/seo/services/seo-audit/'],
    ['/google-my-business-ads/', '/sem/services/google-my-business-ads/'],
    ['/ppc-company-in-florida/','/sem/services/ppc-company-in-florida/'],
    ['/ppc-company-in-usa/','/sem/services/ppc-company-in-usa/'],
    ['/ppc-company-in-new-york/','/sem/services/ppc-company-in-new-york/'],
    ['/seo/services/ai-content-refresh/','/seo/services/ai-content-optimization/'],


    // Link building services
    ['/article-submission-services/', '/seo/services/link-building/article-submission/'],
    ['/citation-submission/', '/seo/services/link-building/citation-submissions/'],
    ['/blog-commenting-service/', '/seo/services/link-building/blog-commenting/'],
    ['/blog-review-service/', '/seo/services/link-building/blog-review/'],
    ['/google-business-profile-management-services/', '/seo/services/gmb-management/'],

    // Industry-specific SEO
    ['/seo-by-industry/jewellery/', '/seo/services/jewellery-seo/'],
    ['/seo-by-industry/finance/', '/seo/services/finance-seo/'],
    ['/seo-by-industry/food-beverage/', '/seo/services/food-beverages-seo/'],

    // Packages and pricing
    ['/seo-packages/', '/seo/pricing/seo-packages/'],
    ['/local-seo-packages/', '/seo/pricing/local-seo-packages/'],
    ['/app-store-aso-packages/', '/seo/pricing/seo-packages/'],
    ['/seo-checklist/', '/seo/seo-checklist/'],
    ['/link-building-packages/', '/seo/pricing/link-building-packages/'],
    ['/cro-packages/','/seo/pricing/seo-packages/'],
    ['/orm-packages/','/seo/pricing/seo-packages/'],
    ['/gmb-service-packages/','/seo/pricing/gmb-service-packages/'],
 ['/guest-posting-service-packages/','/seo/pricing/guest-posting-service-packages/'],


    // Tools redirects
    ['/website-seo-analyzer/', '/seo-tools/website-seo-analyzer/'],
    ['/keyword-analysis/', '/tool/keywords-suggestion-tool/'],
    ['/alexa-rank-checker-tool.php', '/tool/alexa-rank-checker/'],
    ['/tool/en/backlink-maker/', '/tool/backlink-maker/'],
    ['/website-seo-analyzer/recent/', '/website-seo-analyzer/'],

    // Blog category redirects
    ['/category/content-marketing/', '/blog/category/content-marketing/'],
    ['/category/seo/', '/blog/fuel-seo-2017-refreshing-keyword-strategy'],
    ['/category/ppc/', '/blog/category/ppc/'],
    ['/category/google-updates/', '/blog/category/google-updates/'],

    // HTM to HTML redirects
    ['/ppc-services-packages.htm/', '/ppc-services-packages/'],
    ['/seo-packages.htm/', '/seo-packages/'],
    ['/search-engine-optimization-services.htm/', '/search-engine-optimization-services/'],
    ['/small-business-seo-services.htm/', '/small-business-seo-services/'],

    // Case studies and portfolio
    ['/web-portfolios/buffalo-fan-alliance/', '/portfolio/'],
    ['/portfolio/case-studies/', '/case-studies/'],
    ['/case-study/', '/case-studies/'],
    ['/case-studies/chatto-2/', '/case-studies/chatto/'],

    //Mega Menu Bar
    ["/magento-web-development-services","/web-development-services"],
["/laravel-development-services","/web-development-services"],
["/laravel-development-services","/web-development-services"],
["/custom-php-development-services-company","/web-development-services"],
["/asp-dot-net-development-services","/web-development-services"],
    // Clean URL redirects
    ['/$/', '/'],

    //  marketing
    ['/digital-marketing-free-consultation/', '/digital-marketing-services'],
    ['/content-marketing-packages/', '/seo/pricing/seo-content-writing-packages/'],
    ['/digital-marketing-packages/', '/sem/packages/'],
    ['/content-marketing-services/', '/seo/services/content-seo/'],
    ['/seo-by-industry/legal/',"/seo/services/seo-for-law-firms/"],
    ["/seo-services/legal-seo/","/seo/services/seo-for-law-firms/"],
    // Common blog post redirects
    ['/google-bard-vs-chatgpt/', '/blog/google-bard-vs-chatgpt/'],
    ['/ai-content-writing-benefits-drawbacks-and-winning-strategies/', '/blog/ai-content-writing-benefits-drawbacks/'],
    ['/how-local-seo-services-drive-more-foot-traffic/', '/blog/how-local-seo-services-drive-more-foot-traffic/'],
    ['/conversion-rate-its-impact-on-performance-marketing/', '/blog/conversion-rate-its-impact-on-performance-marketing/'],
    ['/guest-posting-mistakes-to-avoid/', '/blog/guest-posting-mistakes-to-avoid/'],
    ['/app-store-optimization-guide-to-optimize/', '/blog/app-store-optimization-guide-to-optimize/'],
    ['/bidding-strategy-for-google-adwords/', '/blog/bidding-strategy-for-google-adwords/'],
    ['/effective-ad-copy-in-google-ads/', '/blog/effective-ad-copy-in-google-ads/'],
    ['/what-are-ppc-services/', '/blog/what-are-ppc-services/'],
    ['/organic-search-vs-paid-search/', '/blog/organic-search-vs-paid-search/'],
    ['/google-my-business-optimization-checklist/', '/blog/google-my-business-optimization-checklist/'],
    ['/latest-keywords-type-boost-seo-strategy/', '/blog/latest-keywords-type-boost-seo-strategy/'],
    ['/seo-reporting-tools/', '/blog/seo-reporting-tools/'],
    ['/chatgpt-prompts/', '/blog/chatgpt-prompts/'],
    ['/path-exploration-report-in-ga4/', '/blog/path-exploration-report-in-ga4/'],
    ['/google-ads-online-success/', '/blog/google-ads-online-success/'],
    ['/free-seo-tools/', '/blog/free-seo-tools/'],
    ['/youtube-marketing-plan/', '/blog/youtube-marketing-plan/'],
    ['/google-shopping-ads-strategy-a-comprehensive-guide/', '/blog/google-shopping-ads-strategy-a-comprehensive-guide/'],
    ['/paid-ads-in-performance-marketing/', '/blog/paid-ads-in-performance-marketing/'],
    ['/drive-more-traffic-and-sales-with-google-my-business/', '/blog/drive-more-traffic-and-sales-with-google-my-business/'],
    ['/social-media-marketing-for-beginners-a-complete-guide/', '/blog/social-media-marketing-for-beginners-a-complete-guide/'],
    ['/google-analytics-for-beginners/', '/blog/google-analytics-for-beginners/'],
    ['/common-google-ads-mistakes/', '/blog/common-google-ads-mistakes/'],
    ['/how-does-domain-authority-differ-from-page-authority/', '/blog/how-does-domain-authority-differ-from-page-authority/'],
    ['/omnichannel-marketing/', '/blog/omnichannel-marketing/'],
    ['/introduction-to-google-analytics-4/', '/blog/introduction-to-google-analytics-4/'],
    ['/google-will-send-alert-google-analytics-hacked-sites/', '/blog/google-will-send-alert-google-analytics-hacked-sites/'],
    ['/keyword-analysis-tool-suitable/', '/blog/keyword-analysis-tool-suitable/'],
    ['/how-to-create-twitter-threads/', '/blog/how-to-create-twitter-threads/'],
    ['/what-are-seo-services/', '/blog/what-are-seo-services/'],
    ['/fuel-seo-2017-refreshing-keyword-strategy.htm/', '/blog/fuel-seo-2017-refreshing-keyword-strategy'],
    ['/blog/ethical-link-building-the-beginners-guide', '/blog/seo/ethical-link-building-the-beginners-guide'],
    ['/blog/unveiling-the-seo-potential-with-generative-ai', '/blog/seo/unveiling-the-seo-potential-with-generative-ai'],
    ['/blog/seo/log-file-analysis-seo-guide/','/blog/seo/what-is-log-file-analysis-guide'],
    ['/blog/seo/anchor-text-optimization-guide/', '/blog/seo/what-is-anchor-text/'],


    ['/how-to-increase-website-traffic/', '/blog/seo/how-to-increase-website-traffic/'],
    ['/https:/www.w3era.com/seo/services/seo-consulting/', '/seo/services/seo-consulting/'],
    ['/10-best-chatgpt-plugins/', '/blog/artificial-intelligence/10-best-chatgpt-plugins/'],
    ['/google-advanced-image-search/', '/blog/seo/google-advanced-image-search/'],
    ['/structured-data-markup/', '/blog/seo/structured-data-markup/'],
    ['/home/', '/'],
    ['/performance-measurement-in-performance-marketing/', '/blog/performance-marketing/performance-measurement-in-performance-marketing/'],
    ['/blog/seo/carpet-cleaning-local-seo-service/', '/blog/local-seo/carpet-cleaning-local-seo-service/'],
    ['/seo-tools/get-source-code-of-webpage/output/', '/seo-tools/get-source-code-of-webpage/'],
    ['/blog/tag/wordpress-development/', '/wordpress-development-packages/'],
    ['/blog/tag/wordpress-development-services/', '/wordpress-development-services/'],
    ['/blog/seo/popular-technical-seo-tools/', '/blog/seo/top-10-technical-seo-tools/'],
    ['/blog/mastering-white-label-seo-your-ultimate-guide/feed/', '/blog/seo/mastering-white-label-seo-your-ultimate-guide/'],
    ['/yoast-seo-schema-wordpress-plugin/', '/blog/seo/yoast-seo-schema-wordpress-plugin/'],
    ['/blog/sem/ai-driven-sem-strategies-maximize-roi/', '/blog/sem/maximize-roi-with-ai-driven-sem-strategies/'],
    ['/blog/seo/technical-seo-checklist-guidlines/', '/blog/seo/technical-seo-checklist/'],
    ['/blog/seo/what-is-domain-authority/', '/blog/seo/how-does-domain-authority-differ-from-page-authority/'],
    ['/blog/seo/google-maps-ranking-guide/', '/blog/seo/how-to-rank-on-google-maps-the-complete-guide/'],
    ['/blog/seo/website-migration-guide-boost-seo/', '/blog/seo/website-migration-without-losing-rankings/'],
    ['/blog/seo/common-website-migration-errors/', '/blog/seo/website-migration-without-losing-rankings/'],
    ['/blog/seo/ultimate-seo-migration-checklist-guide/', '/blog/seo/website-migration-without-losing-rankings/'],
    ['/blog/seo/seo-trends-with-the-latest-seo-updates/', '/blog/seo/seo-trends/'],
    ['/blog/seo/trends-will-keep-buzzing-seo-world-2018/', ' /blog/seo/seo-trends/'],

    ['/blog/seo/drive-more-traffic-and-sales-with-google-my-business/', '/blog/seo/google-my-business-optimization-checklist/'],
    ['/blog/seo/supercharge-your-local-seo-with-gmb-audit-tool/', '/blog/seo/google-my-business-optimization-checklist/'],
    ['/blog/artificial-intelligence/google-ai-overviews-optimization-guide/', '/blog/seo/google-sge-ranking-guide/'],
    ["/blog/local-seo/significant-faqs-local-seo/","/blog/seo/significant-faqs-local-seo/"],

    ["/blog/google-ad-extensions-for-your-ppc-campaigns/","/blog/ppc/google-ad-extensions-for-your-ppc-campaigns/"],
    ["/blog/the-rise-of-voice-search-on-digital-marketing/","/blog/seo/the-rise-of-voice-search-on-digital-marketing/"],
    ["/blog/organic-seo-services-can-boost-traffic/","/blog/seo/organic-seo-services-can-boost-traffic/"],
    ["/blog/what-are-ppc-services/","/blog/ppc/what-are-ppc-services/"],
    ["/blog/guide-of-seo/","/blog/seo/guide-of-seo/"],
    ["/blog/8-ways-ai-is-being-used-in-marketing/","/blog/artificial-intelligence/8-ways-ai-is-being-used-in-marketing"],
    ["/blog/google-my-business-optimization-checklist/","/blog/seo/google-my-business-optimization-checklist"],
    ["/blog/5-effective-strategies-to-boost-local-nap-seo/","/blog/local-seo/nap-consistency-local-seo-guide"],
    ["/blog/bidding-strategy-for-google-adwords/","/blog/ppc/bidding-strategy-for-google-adwords"],
    ["/blog/guest-post-link-warning-alarming-signal-google/","/blog/seo/guest-post-link-warning-alarming-signal-google/"],

       ["/seo/services/local-seo/","/local-seo/services/"],
       
       ["/seo-services-manchester/","/seo/services/manchester/"],

       // Verified legacy and audit redirects
       ["/facebook-advertising-service/", "/google-ads-services/"],
       ["/seo-services/franchise-seo/", "/seo/services/franchise-seo/"],
       ["/seo-pricing-local-seo-packages/", "/seo/pricing/local-seo-packages/"],
       ["/seo/pricing/seo/packages/", "/seo/pricing/seo-packages/"],
       ["/seo/services/local-seo/london/", "/seo/services/london/"],
       ["/contact/", "/contact-us/"],
       ["/local-seo/", "/local-seo/services/"],
       ["/seo/services/finance-seo/seo/services/ai-seo-audit/", "/seo/services/ai-seo-audit/"],
       ["/seo/services/veterinary-seo/get-a-free-seo-audit/", "/get-a-free-seo-audit/"]
]);

export default function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
    const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
    const host = forwardedHost || request.headers.get('host') || request.nextUrl.host;
    const isLocal = host.includes('localhost') || host.startsWith('127.0.0.1');


    // Clean backslashes or encoded backslashes (e.g., /\ or \ or %5C)
    if (pathname.includes('\\') || /%5[cC]/i.test(pathname)) {
        const cleanedPath = pathname.replace(/\\+/g, '').replace(/%5[cC]/gi, '').replace(/\/+/g, '/');
        const destination = cleanedPath.endsWith('/') ? cleanedPath : `${cleanedPath}/`;
        return NextResponse.redirect(getRedirectUrl(request, destination, search), 301);
    }

    // Narrowly-scoped redirect for malformed W3era URLs like /https:/www.w3era.com/... or /https://www.w3era.com/...
    if (/^\/?https?:\/+(?:www\.)?w3era\.com(?:\/|$)/i.test(pathname)) {
        const cleanPath = pathname.replace(/^\/?https?:\/+(?:www\.)?w3era\.com\/?/i, '/');
        const destination = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
        if (destination !== pathname) {
            return NextResponse.redirect(getRedirectUrl(request, destination, search), 301);
        }
    }

    // Normalize path - remove trailing slash except for root
    const normalizedPath = pathname === '/' ? pathname : pathname.replace(/\/$/, '');

    // Check exact redirects first
    if (exactRedirects.has(normalizedPath)) {
        const destination = exactRedirects.get(normalizedPath)!;
        return NextResponse.redirect(getRedirectUrl(request, destination, search), 301);
    }

    // Check exact redirects with trailing slash
    if (exactRedirects.has(normalizedPath + '/')) {
        const destination = exactRedirects.get(normalizedPath + '/')!;
        return NextResponse.redirect(getRedirectUrl(request, destination, search), 301);
    }

    // Handle dynamic patterns

    // /tool/* -> /seo-tools/*
    if (pathname.startsWith('/tool/') && !pathname.startsWith('/seo-tools/')) {
        const newPath = pathname.replace('/tool/', '/seo-tools/');
        return NextResponse.redirect(getRedirectUrl(request, newPath, search), 301);
    }

    // /blog/case-studies/* -> /case-studies/*
    if (pathname.startsWith('/blog/case-studies/')) {
        const newPath = pathname.replace('/blog/case-studies/', '/case-studies/');
        return NextResponse.redirect(getRedirectUrl(request, newPath, search), 301);
    }

    // /blog/web-portfolios/* -> /portfolio/*
    if (pathname.startsWith('/blog/web-portfolios/')) {
        const newPath = pathname.replace('/blog/web-portfolios/', '/portfolio/');
        return NextResponse.redirect(getRedirectUrl(request, newPath, search), 301);
    }

    // Handle /blog/google-updates/* -> /news/google-updates/*
    if (pathname.startsWith('/blog/google-updates/')) {
        const newPath = pathname.replace('/blog/google-updates/', '/news/google-updates/');
        return NextResponse.redirect(getRedirectUrl(request, newPath, search), 301);
    }

    // Handle feed redirects: /blog/:slug/feed -> /blog/:slug/feed.xml
    if (pathname.match(/^\/blog\/[^\/]+\/feed$/)) {
        return NextResponse.redirect(getRedirectUrl(request, `${pathname}.xml`, search), 301);
    }

    // Handle specific blog category reorganization
    const blogCategoryMap = new Map([
        // SEO blog posts
      
        ['/blog/15-ways-how-seo-can-help-your-business-grow/', '/blog/seo/15-ways-how-seo-can-help-your-business-grow/'],
        ['/blog/what-is-robots-txt', '/blog/seo/what-is-robots-txt'],
        ['/blog/seo-checklist-for-e-commerce-website/', '/blog/seo/seo-checklist-for-e-commerce-website/'],
        ['/blog/what-is-ai-overviews-their-impact-on-seo/', '/blog/seo/what-is-ai-overviews-their-impact-on-seo/'],
        ['/blog/internal-links-best-practices-for-seo/', '/blog/seo/internal-links-best-practices-for-seo/'],
        ['/blog/what-is-external-links-best-practices-for-seo/', '/blog/seo/what-is-external-links-best-practices-for-seo/'],
        ['/blog/10-reasons-why-seo-is-important-for-web-design/', '/blog/seo/10-reasons-why-seo-is-important-for-web-design/'],
        ['/blog/predictive-seo-using-ai/', '/blog/seo/predictive-seo-using-ai/'],
        ['/blog/website-migration-guide-boost-seo/', '/blog/seo/website-migration-guide-boost-seo/'],
        ['/blog/unlocking-mobile-seo-success-strategies/', '/blog/seo/unlocking-mobile-seo-success-strategies/'],
        ['/blog/seo-content-writing-tips/', '/blog/seo/seo-content-writing-tips/'],
        ['/blog/gain-organic-search-social-media-impact-seo/', '/blog/seo/gain-organic-search-social-media-impact-seo/'],
        ['/blog/semantic-seo-guide-to-achieve-higher-ranking/', '/blog/seo/semantic-seo-guide-to-achieve-higher-ranking/'],
        ['/blog/seo-tips-organic-traffic-generator/', '/blog/seo/seo-tips-organic-traffic-generator/'],
        ['/blog/how-to-create-an-effective-seo-strategy-to-maximize-your-small-business/', '/blog/seo/how-to-create-an-effective-seo-strategy-to-maximize-your-small-business/'],
        ['/blog/unveiling-the-seo-potential-with-generative-ai/', '/blog/seo/unveiling-the-seo-potential-with-generative-ai/'],
        ['/blog/chatgpt-game-changing-ai-for-seo-and-content-marketing/', '/blog/seo/chatgpt-game-changing-ai-for-seo-and-content-marketing/'],
        ['/blog/avoid-5-common-e-commerce-seo-mistakes-attaining-success-business/', '/blog/seo/avoid-5-common-e-commerce-seo-mistakes-attaining-success-business/'],
        ['/blog/link-wheel-strategy-seo/', '/blog/seo/link-wheel-strategy-seo/'],
        ['/blog/on-page-seo-checklist/', '/blog/seo/on-page-seo-checklist/'],
        ['/blog/3-aspects-seo-exhibits-exceptional-qualities-betterment-companies/', '/blog/seo/3-aspects-seo-exhibits-exceptional-qualities-betterment-companies/'],
        ['/blog/fuel-seo-2017-refreshing-keyword-strategy/', '/blog/seo/fuel-seo-2017-refreshing-keyword-strategy/'],
        ['/blog/expansion-ai-affecting-game-seo/', '/blog/seo/expansion-ai-affecting-game-seo/'],
        ['/blog/seo-missing-league-brand-establishment/', '/blog/seo/seo-missing-league-brand-establishment/'],
        ['/blog/breakthrough-google-algorithms-advanced-seos-know/', '/blog/seo/breakthrough-google-algorithms-advanced-seos-know/'],
        ['/blog/seo-2017-scoop-average-seo-pricing-quotient/', '/blog/seo/seo-2017-scoop-average-seo-pricing-quotient/'],
        ['/blog/mobile-seo-checklist/', '/blog/seo/mobile-seo-checklist/'],
        ['/blog/how-to-choose-a-perfect-seo-package-for-your-website/', '/blog/seo/how-to-choose-a-perfect-seo-package-for-your-website/'],
        ['/blog/mastering-white-label-seo-your-ultimate-guide/', '/blog/seo/mastering-white-label-seo-your-ultimate-guide/'],
        ['/blog/what-are-the-most-important-seo-ranking-factors/', '/blog/seo/what-are-the-most-important-seo-ranking-factors/'],
        ['/blog/what-makes-seo-an-effective-solution-to-boost-sales/', '/blog/seo/what-makes-seo-an-effective-solution-to-boost-sales/'],
        ['/blog/how-to-create-a-successful-seo-budget-plan/', '/blog/seo/how-to-create-a-successful-seo-budget-plan/'],
        ['/blog/what-are-seo-services/', '/blog/seo/what-are-seo-services/'],
        ['/blog/organic-seo-services-can-boost-traffic/', '/blog/seo/organic-seo-services-can-boost-traffic/'],
        ['/blog/latest-keywords-type-boost-seo-strategy/', '/blog/seo/latest-keywords-type-boost-seo-strategy/'],
        ['/blog/the-top-8-seo-strategies-for-educational-institutes-in-2023/', '/blog/seo/the-top-8-seo-strategies-for-educational-institutes/'],
        ['/blog/seo-competitor-analysis-guide/', '/blog/seo/seo-competitor-analysis-guide/'],
        ['/blog/yoast-seo-schema-wordpress-plugin/', '/blog/seo/yoast-seo-schema-wordpress-plugin/'],
        ['/blog/types-of-seo-services/', '/blog/seo/types-of-seo-services/'],
        ['/blog/screaming-frog-seo-spider/', '/blog/seo/screaming-frog-seo-spider/'],
        ['/blog/6-essential-components-of-effective-seo-packages/', '/blog/seo/6-essential-components-of-effective-seo-packages/'],

        // Content Marketing
        ['/blog/10-quick-website-content-ideas', '/blog/content-marketing/10-quick-website-content-ideas'],
        ['/blog/3-strategies-for-elevating-your-content-marketing-in-2021', '/blog/content-marketing/3-strategies-for-elevating-your-content-marketing'],
        ['/blog/content-marketing-strategies', '/blog/content-marketing/content-marketing-strategies'],
        ['/blog/3-strategies-for-elevating-your-content-marketing-in-2020', '/blog/content-marketing/3-strategies-for-elevating-your-content-marketing'],
        ['/blog/top-5-best-content-management-systems-for-seo', '/blog/content-marketing/top-5-best-content-management-systems-for-seo'],

        // Web Development
        ['/blog/how-much-does-website-development-cost/', '/blog/web-development/how-much-does-website-development-cost/'],
        ['/blog/free-wordpress-website-migration-plugins/', '/blog/web-development/free-wordpress-website-migration-plugins/'],
        ['/blog/latest-web-development-trends/', '/blog/web-development/latest-web-development-trends/'],
        ['/blog/wordpress-4-1-boon-future-bloggers-content-developers/', '/blog/web-development/wordpress-4-1-boon-future-bloggers-content-developers/'],
        ['/blog/integrate-chatgpt-into-wordpress-development/', '/blog/web-development/integrate-chatgpt-into-wordpress-development/'],
        ['/blog/guide-to-e-commerce-website-development/', '/blog/web-development/guide-to-e-commerce-website-development/'],
        ['/blog/top-7-advantages-of-custom-web-development-services/', '/blog/web-development/top-7-advantages-of-custom-web-development-services/'],
        ['/blog/web-design-color-hacks-to-double-conversions/', '/blog/web-development/web-design-color-hacks-to-double-conversions/'],
        ['/blog/speed-of-a-wordpress-site/', '/blog/web-development/speed-of-a-wordpress-site/'],
        ['/blog/top-faqs-about-mobile-friendly-websites/', '/blog/web-development/top-faqs-about-mobile-friendly-websites/'],
        ['/blog/how-to-make-your-wordpress-site-mobile-friendly-the-complete-guide-for-beginners/', '/blog/web-development/how-to-make-your-wordpress-site-mobile-friendly-the-complete-guide-for-beginners/'],
        ['/blog/web-development/', '/blog/website-development/'],
        ['/blog/web-development/top-7-advantages-of-custom-web-development-services', '/blog/website-development/top-7-advantages-of-custom-web-development-services'],
        ['/blog/web-development/how-to-make-your-wordpress-site-mobile-friendly-the-complete-guide-for-beginners', '/blog/website-development/how-to-make-your-wordpress-site-mobile-friendly-the-complete-guide-for-beginners'],
        ['/blog/web-development/top-faqs-about-mobile-friendly-websites', '/blog/website-development/top-faqs-about-mobile-friendly-websites'],
        ['/blog/web-development/speed-of-a-wordpress-site', '/blog/website-development/speed-of-a-wordpress-site'],
        ['/blog/web-development/web-design-color-hacks-to-double-conversions', '/blog/website-development/web-design-color-hacks-to-double-conversions'],
        ['/blog/web-development/guide-to-e-commerce-website-development', '/blog/website-development/guide-to-e-commerce-website-development'],
        ['/blog/web-development/integrate-chatgpt-into-wordpress-development', '/blog/website-development/integrate-chatgpt-into-wordpress-development'],
        ['/blog/web-development/wordpress-4-1-boon-future-bloggers-content-developers', '/blog/website-development/wordpress-4-1-boon-future-bloggers-content-developers'],
        ['/blog/web-development/latest-web-development-trends', '/blog/website-development/latest-web-development-trends'],
        ['/blog/web-development/free-wordpress-website-migration-plugins', '/blog/website-development/free-wordpress-website-migration-plugins'],
        ['/blog/web-development/how-much-does-website-development-cost', '/blog/website-development/how-much-does-website-development-cost'],
        ['/blog/web-development', '/blog/website-development'],
        ['/testimonial', '/testimonials'],
        

        // Digital Marketing
        ['/blog/how-to-choose-digital-marketing-agency/', '/blog/digital-marketing/how-to-choose-digital-marketing-agency/'],
        ['/blog/online-marketing-services-can-boost-your-business-growth/', '/blog/digital-marketing/online-marketing-services-can-boost-your-business-growth/'],
        ['/blog/amazon-launches-bill-to-ship-to-feature/', '/blog/digital-marketing/amazon-launches-bill-to-ship-to-feature/'],
        ['/blog/grow-small-business-with-influencer-marketing/', '/blog/digital-marketing/grow-small-business-with-influencer-marketing/'],
        ['/blog/dropshipping-make-money-from-home/', '/blog/digital-marketing/dropshipping-make-money-from-home/'],
        ['/blog/10-strategies-to-make-your-brand-valuable/', '/blog/digital-marketing/10-strategies-to-make-your-brand-valuable/'],
        ['/blog/develop-a-profitable-digital-marketing-funnel/', '/blog/digital-marketing/develop-a-profitable-digital-marketing-funnel/'],
        ['/blog/5-steps-to-create-a-digital-marketing-plan/', '/blog/digital-marketing/5-steps-to-create-a-digital-marketing-plan/'],
        ['/blog/5-great-b2b-business-ideas-for-2024/', '/blog/digital-marketing/5-great-b2b-business-ideas/'],
        ['/blog/importance-of-digital-marketing-for-business/', '/blog/digital-marketing/importance-of-digital-marketing-for-business/'],
        ['/blog/top-digital-marketing-services-to-grow-your-business/', '/blog/digital-marketing/top-digital-marketing-services-to-grow-your-business/'],
        ['/blog/what-is-email-marketing-why-it-still-matters/', '/blog/digital-marketing/what-is-email-marketing-why-it-still-matters/'],
        ['/blog/the-latest-emerging-digital-marketing-trends/', '/blog/digital-marketing/the-latest-emerging-digital-marketing-trends/'],
        ['/blog/boost-your-shopify-e-commerce-store/', '/blog/digital-marketing/boost-your-shopify-e-commerce-store/'],
        ['/blog/impactful-changes-expected-digital-marketing-world-2018/', '/blog/digital-marketing/impactful-changes-expected-digital-marketing-world/'],

        // PPC
        ['/blog/google-ads-performance-max-campaign/', '/blog/ppc/google-ads-performance-max-campaign/'],
        ['/blog/40-ppc-tools-for-any-task/', '/blog/ppc/40-ppc-tools-for-any-task/'],
        ['/blog/5-ppc-trends-to-get-ready-for-in-2021/', '/blog/ppc/5-ppc-trends/'],
        ['/blog/effective-ad-copy-in-google-ads/', '/blog/ppc/effective-ad-copy-in-google-ads/'],
        ['/blog/essential-ppc-marketing-trends/', '/blog/ppc/essential-ppc-marketing-trends/'],
        ['/blog/5-types-of-ppc-ad-fraud-in-ppc-campaign/', '/blog/ppc/5-types-of-ppc-ad-fraud-in-ppc-campaign/'],
        ['/blog/google-shopping-ads-strategy-a-comprehensive-guide/', '/blog/ppc/google-shopping-ads-strategy-a-comprehensive-guide/'],
        ['/blog/google-rolling-color-ad-label-text-ads-yellow-green/', '/blog/ppc/google-rolling-color-ad-label-text-ads-yellow-green/'],
        ['/blog/google-ad-extensions-for-your-ppc-campaigns/', '/blog/ppc/google-ad-extensions-for-your-ppc-campaigns/'],
        ['/blog/common-google-ads-mistakes/', '/blog/ppc/common-google-ads-mistakes/'],
        ['/blog/google-ads-online-success/', '/blog/ppc/google-ads-online-success/'],
        ['/blog/latest-google-adwords-update-google/', '/blog/ppc/latest-google-adwords-update-google/'],
        ['/blog/maximize-your-conversion-rate-with-paid-ads/', '/blog/ppc/maximize-your-conversion-rate-with-paid-ads/'],
        ['/blog/how-to-improve-the-profitability-of-your-display-ads-right-now/', '/blog/ppc/how-to-improve-the-profitability-of-your-display-ads-right-now/'],
        ['/blog/what-are-ppc-services/', '/blog/ppc/what-are-ppc-services/'],
        ['/blog/different-types-of-paid-advertising-to-grow-your-business/', '/blog/ppc/different-types-of-paid-advertising-to-grow-your-business/'],
        ['/blog/5-ppc-trends-to-get-ready-for-in-2020/', '/blog/ppc/5-ppc-trends/'],
        ['/blog/recent-sem-test-google-adwords-click-sms-ad-extension/', '/blog/ppc/recent-sem-test-google-adwords-click-sms-ad-extension/'],
        ['/blog/bidding-strategy-for-google-adwords/', '/blog/ppc/bidding-strategy-for-google-adwords/'],
        ['/blog/google-ads-performance-max-campaigns-update/', '/blog/ppc/google-ads-performance-max-campaigns-update/'],
        ['/blog/5-powerful-b2b-lead-generation-tips/', '/blog/ppc/5-powerful-b2b-lead-generation-tips/'],
        ['/blog/20-tips-for-aligning-seo-ppc-for-better-ecommerce-results/', '/blog/ppc/20-tips-for-aligning-seo-ppc-for-better-ecommerce-results/'],
        ["/blog/seo/5-effective-strategies-to-boost-local-nap-seo","/blog/local-seo/nap-consistency-local-seo-guide"],
        ["/blog/essential-ppc-marketing-trends","/blog/ppc/essential-ppc-marketing-trends"],
        ['/blog/seo/what-is-video-seo-guide/','/blog/seo/video-seo-optimization-guide/'],
       
    ]);

    // Check blog category redirects
    if (blogCategoryMap.has(normalizedPath)) {
        const destination = blogCategoryMap.get(normalizedPath)!;
        return NextResponse.redirect(getRedirectUrl(request, destination, search), 301);
    }

    // Enforce HTTPS and canonical www.w3era.com in production for non-redirected requests
    if (!isLocal) {
        const isHttp = forwardedProto === 'http' || request.nextUrl.protocol === 'http:';
        const isBareDomain = host === 'w3era.com';
        if (isHttp || isBareDomain) {
            const httpsUrl = new URL(pathname + (search || ''), 'https://www.w3era.com');
            return NextResponse.redirect(httpsUrl, 301);
        }
    }

    // Pass along normalized geo headers for downstream Server Components
    const requestHeaders = new Headers(request.headers);
    const country =
        request.headers.get('cf-ipcountry') ||
        request.headers.get('x-country-code') ||
        request.headers.get('x-vercel-ip-country') ||
        request.headers.get('cloudfront-viewer-country') ||
        request.headers.get('x-country');

    if (country) {
        requestHeaders.set('x-country-code', country.trim().toUpperCase());
    }

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - robots.txt, sitemap.xml (SEO files)
         * - images, media (static assets)
         */
        '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|images|media|public).*)',
    ],
};
