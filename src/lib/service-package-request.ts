import { isIP } from 'node:net';
import { BASE_URL } from '@/util/api';

export type PricingCurrency = {
  code: 'INR' | 'USD';
  symbol: string;
  country?: string | null;
  converted?: boolean;
  fallback?: boolean;
};

export class ServicePackageError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'ServicePackageError';
  }
}

// Only trust these headers because the production ingress replaces them.
// The Next.js listener must not be directly exposed to untrusted clients.
export function getVisitorIp(requestHeaders: Pick<Headers, 'get'>): string | undefined {
  const realIp = requestHeaders.get('x-real-ip')?.trim();
  if (realIp && isIP(realIp)) return realIp;
  const firstForwarded = requestHeaders.get('x-forwarded-for')?.split(',')[0].trim();
  return firstForwarded && isIP(firstForwarded) ? firstForwarded : undefined;
}

export function getServicePackageUrl(slug: string): URL {
  const parts = slug.split('/');
  if (parts.some((part) => !part || part === '.' || part === '..')) {
    throw new ServicePackageError('Invalid service slug');
  }
  return new URL('service-package/' + parts.map(encodeURIComponent).join('/') + '/', BASE_URL);
}

export async function requestServicePackage(slug: string, requestHeaders: Pick<Headers, 'get'>) {
  const visitorIp = getVisitorIp(requestHeaders);
  const outgoingHeaders: Record<string, string> = { Accept: 'application/json' };
  if (visitorIp) outgoingHeaders['X-Forwarded-For'] = visitorIp;
  // Nginx trusts the production server source address and resolves this visitor IP.
  // With no forwarded IP, use the currency actually returned by the backend.
  const response = await fetch(getServicePackageUrl(slug), {
    headers: outgoingHeaders,
    cache: 'force-cache',
    signal: AbortSignal.timeout(35_000),
  });
  if (!response.ok) {
    throw new ServicePackageError('Service package request failed: ' + response.status, response.status);
  }
  const payload = await response.json();
  if (!payload || typeof payload !== 'object' || !payload.data) {
    throw new ServicePackageError('Invalid service package response');
  }
  const groups = payload.data.packagecategory;
  if (Array.isArray(groups) && groups.length) {
    // The live API currently exposes X-Currency; newer deployments also include
    // the JSON currency block. Accept both without changing any price strings.
    const headerCode = response.headers.get('x-currency')?.trim().toUpperCase();
    const currency = (payload.currency ?? (
      headerCode === 'USD' || headerCode === 'INR'
        ? { code: headerCode, symbol: headerCode === 'INR' ? '₹' : '$' }
        : undefined
    )) as PricingCurrency | undefined;
    if (!currency || !['USD', 'INR'].includes(currency.code) ||
        currency.symbol !== (currency.code === 'INR' ? '₹' : '$')) {
      throw new ServicePackageError('Pricing API must return valid currency metadata');
    }
    payload.currency = {
      ...currency,
      fallback: currency.code === 'USD' && (!visitorIp || ('country' in currency && !currency.country)),
    };
    payload.data.packagecategory = groups.map((group: any) => {
      if (!group || typeof group.title !== 'string' || !Array.isArray(group.card)) {
        throw new ServicePackageError('Invalid package group');
      }
      const card = group.card.filter((row: any) => row && row.title);
      for (const row of card) {
        if (typeof row.title !== 'string' ||
            ['basic_type', 'advance_type', 'professional_type', 'premium_type'].some(
              (key) => row[key] !== null && typeof row[key] !== 'string')) {
          throw new ServicePackageError('Invalid package price row');
        }
      }
      return { ...group, card };
    });
  }
  return payload;
}
