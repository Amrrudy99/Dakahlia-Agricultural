import Shell from '@/components/Shell';
import QualityPage from '@/views/QualityPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('quality.pageTitle'), description: t('quality.pageDescription') };
}

export default function Page() {
  return <Shell locale="ar" path="/quality/"><QualityPage locale="ar" /></Shell>;
}
