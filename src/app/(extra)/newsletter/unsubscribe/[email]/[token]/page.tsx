import UnsubscribeClient from './UnsubscribeClient';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return [{ email: 'confirm', token: 'request' }];
}

export default async function Page(props: { params: Promise<{ email: string; token: string }> }) {
  const { email, token } = await props.params;
  return <UnsubscribeClient email={email} token={token} />;
}
