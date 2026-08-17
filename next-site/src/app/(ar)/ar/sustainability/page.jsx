import Shell from '@/components/Shell';
import SustainabilityPage from '@/views/SustainabilityPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('sustainability.pageTitle'), description: t('sustainability.pageDescription') };
}

export default function Page() {
  return <Shell locale="ar" path="/sustainability/"><SustainabilityPage locale="ar" /></Shell>;
}
