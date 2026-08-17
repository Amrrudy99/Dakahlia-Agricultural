import Shell from '@/components/Shell';
import AboutPage from '@/views/AboutPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('about.pageTitle'), description: t('about.pageDescription') };
}

export default function Page() {
  return <Shell locale="ar" path="/about/"><AboutPage locale="ar" /></Shell>;
}
