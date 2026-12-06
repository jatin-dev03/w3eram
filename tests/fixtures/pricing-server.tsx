import React from 'react';
import { renderToString } from 'react-dom/server';
import LocalizedPackages from '../../src/components/serviceComponent/LocalizedPackages';
import { requestServicePackage } from '../../src/lib/service-package-request';
export { getVisitorIp, getServicePackageUrl, requestServicePackage } from '../../src/lib/service-package-request';

export async function renderPricing(requestHeaders: Headers) {
  const payload = await requestServicePackage('seo/pricing/local-seo-packages', requestHeaders);
  const props = {
    props: payload.data.packagecategory,
    currency: payload.currency,
    headtitle: 'Local SEO Packages',
    desc: 'Plans for local businesses',
  };
  return { html: renderToString(<LocalizedPackages {...props} />), props };
}
