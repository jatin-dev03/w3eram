import Packages, { type PackageProps, type PackageCtaProps } from './packages';
import type { PricingCurrency } from '@/lib/service-package-request';

type Props = {
  props: PackageProps[];
  currency?: PricingCurrency;
  headtitle?: string;
  desc?: unknown;
  cta?: PackageCtaProps | null;
  fallbackCtaUrl?: string;
  fallbackCtaText?: string;
};

// One table, rendered from the server response. No browser fetch or loading gate.
export default function LocalizedPackages({
  props,
  currency,
  headtitle,
  desc,
  cta,
  fallbackCtaUrl,
  fallbackCtaText,
}: Props) {
  return (
    <Packages
      props={props}
      currency={currency}
      headtitle={headtitle}
      desc={desc}
      cta={cta}
      fallbackCtaUrl={fallbackCtaUrl}
      fallbackCtaText={fallbackCtaText}
    />
  );
}
