import 'server-only';
import { notFound } from 'next/navigation';
import { getStaticEndpoint } from '@/lib/static-data';
import { requestServicePackage, ServicePackageError } from './service-package-request';
import { sanitizeInternalHttpUrls } from '@/util/api-data';

export async function getServicePackage(slug: string) {
  const normalized = slug.replace(/^\/+|\/+$/g, '');
  const cached = await getStaticEndpoint<any>(`service-package/${normalized}/`);
  if (cached && cached.data) {
    return sanitizeInternalHttpUrls({
      ...cached,
      data: cached.data,
      currency: cached.currency ?? {
        code: 'USD',
        symbol: '$',
        country: null,
        converted: false,
        fallback: true,
      },
    });
  }

  try {
    return sanitizeInternalHttpUrls(await requestServicePackage(slug, new Headers()));
  } catch (error) {
    if (error instanceof ServicePackageError && error.status === 404) notFound();
    throw error;
  }
}
