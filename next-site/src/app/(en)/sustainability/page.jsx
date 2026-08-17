import Shell from '@/components/Shell';
import SustainabilityPage from '@/views/SustainabilityPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('en');
  return { title: t('sustainability.pageTitle'), description: t('sustainability.pageDescription') };
}

export default function Page() {
  return <Shell locale="en" path="/sustainability/"><SustainabilityPage locale="en" /></Shell>;
}
