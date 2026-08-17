import Shell from '@/components/Shell';
import BrandsPage from '@/views/BrandsPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('en');
  return { title: t('brands.pageTitle'), description: t('brands.pageDescription') };
}

export default function Page() {
  return <Shell locale="en" path="/brands/"><BrandsPage locale="en" /></Shell>;
}
