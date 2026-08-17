import Shell from '@/components/Shell';
import QualityPage from '@/views/QualityPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('en');
  return { title: t('quality.pageTitle'), description: t('quality.pageDescription') };
}

export default function Page() {
  return <Shell locale="en" path="/quality/"><QualityPage locale="en" /></Shell>;
}
