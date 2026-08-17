import Shell from '@/components/Shell';
import { PRODUCTS } from '@/views/products';
import { makeT } from '@/lib/i18n';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return Object.keys(PRODUCTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = PRODUCTS[slug];
  if (!entry) return {};
  const t = makeT('en');
  return {
    title: t('products.' + entry.pkey + '.pageTitle'),
    description: t('products.' + entry.pkey + '.pageDescription'),
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const entry = PRODUCTS[slug];
  if (!entry) notFound();
  const View = entry.view;
  return (
    <Shell locale="en" path={`/products/${slug}/`}>
      <View locale="en" />
    </Shell>
  );
}
