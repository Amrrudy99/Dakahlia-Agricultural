import Shell from '@/components/Shell';
import NewsPage from '@/views/NewsPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('en');
  return { title: t('news.pageTitle'), description: t('news.pageDescription') };
}

export default function Page() {
  return <Shell locale="en" path="/news/"><NewsPage locale="en" /></Shell>;
}
