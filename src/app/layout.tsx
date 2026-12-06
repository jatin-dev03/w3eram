import ExternalLinkHandler from "@/components/auto-external-links";
import Canonical from "@/components/Canonical";
import RouteLoader from "@/components/CommonComponent/RouteLoader";
import TrackingParamsCleaner from "@/components/TrackingParamsCleaner";
import { ApiProvider } from "@/helpers/apiContext";
import { getBasicDetails } from "@/lib/basic-details";
import { GeistSans } from "geist/font/sans";
import { GeistSerif } from "geist/font/serif/variable";
import { WhatsAppFloatingButton, ClientSeasonalPopup, ClientToaster } from '@/components/CommonComponent/ClientOnlyComponents';
import Script from "next/script";
import { Suspense } from "react";
import { Toaster } from 'react-hot-toast';
import "./globals.css";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const basicDetails = await getBasicDetails();

  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistSerif.variable}`}>
      <head>
        <Canonical />

        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />

        <link
          rel="icon"
          type="image/png"
          href="https://www.w3era.com/media/metadata/Icon-W3era.png"
          sizes="32x32"
        />
        <link
          rel="icon"
          type="image/png"
          href="https://www.w3era.com/media/metadata/Icon-W3era.png"
          sizes="192x192"
        />
        <link
          rel="shortcut icon"
          href="https://www.w3era.com/media/metadata/Icon-W3era_U2uuGbV.png"
          type="image/png"
        />
        <link
          rel="apple-touch-icon"
          href="https://www.w3era.com/media/metadata/Icon-W3era_6HfkRmS.png"
        />
        <link rel="manifest" href="/manifest.json" />

        <meta
          name="google-site-verification"
          content="ZGKRQAh5oMkK8yeCtO_Ga5pb-HCwcV0JqzDQWtmobFg"
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />

        {/* Google Tag Manager */}
        <Script
          id="gtm"
          type="text/javascript"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
              gtag("set", "linker", {"domains":["www.w3era.com"]});
              gtag("set", "developer_id.dZTNiMT", true);
              ( function( w, d, s, l, i ) {
                w[l] = w[l] || [];
                w[l].push( {'gtm.start': new Date().getTime(), event: 'gtm.js'} );
                var f = d.getElementsByTagName( s )[0],
                    j = d.createElement( s ), dl = l != 'dataLayer' ? '&l=' + l : '';
                j.async = true;
                j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
                f.parentNode.insertBefore( j, f );
            } )( window, document, 'script', 'dataLayer', 'GTM-WJW2WL3' );
              // Preserve GTM startup before the original explicit GA4 config.
              // Do not depend on the external container to initialize GA4.
              gtag("js", new Date());
              gtag("config", "G-SQ89MG760K");`,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body className={GeistSans.className}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WJW2WL3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <ClientToaster />

        <ApiProvider initialBasicDetails={basicDetails}>
          <Suspense fallback={null}>
            <RouteLoader />
          </Suspense>
          <Suspense fallback={null}>
            <TrackingParamsCleaner />
          </Suspense>
          {children}
          <ExternalLinkHandler />
          {/* Seasonal festive offer popup */}
          <ClientSeasonalPopup />
        </ApiProvider>

        {/* Preserve the standalone GA4 integration as well as GTM. Both use
            the queue initialized above. Audit the published GTM configuration
            for duplicate GA4 page views before changing tracking ownership. */}
        <Script
          id="google-gtagjs-js"
          src="https://www.googletagmanager.com/gtag/js?id=G-SQ89MG760K"
          strategy="afterInteractive"
        />
        <Script
          id="facebook-pixel"
          type="text/javascript"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '143457775519591');
      fbq('track', 'PageView');
    `,
          }}
        />

        {/* <Script
          id="crisp-chat"
          type="text/javascript"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
      window.$crisp = [];
      window.CRISP_WEBSITE_ID = "5f02f209-fa11-41d8-b20e-b62bd58817d2";
      (function () {
        var d = document;
        var s = d.createElement("script");
        s.src = "https://client.crisp.chat/l.js";
        s.async = 1;
        d.getElementsByTagName("head")[0].appendChild(s);
      })();
    `,
          }}
        /> */}

        <WhatsAppFloatingButton />

        <noscript>
          <img
            alt=""
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=143457775519591&ev=PageView&noscript=1"
          />
        </noscript>
      </body>
    </html>
  );
}
