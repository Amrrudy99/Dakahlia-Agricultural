import Shell from '@/components/Shell';
import BrandsPage from '@/views/BrandsPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('brands.pageTitle'), description: t('brands.pageDescription') };
}

export default function Page() {
  return <Shell locale="ar" path="/brands/"><BrandsPage locale="ar" /></Shell>;
}
