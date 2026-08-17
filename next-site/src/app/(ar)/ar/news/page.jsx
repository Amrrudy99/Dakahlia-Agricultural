import Shell from '@/components/Shell';
import NewsPage from '@/views/NewsPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('news.pageTitle'), description: t('news.pageDescription') };
}

export default function Page() {
  return <Shell locale="ar" path="/news/"><NewsPage locale="ar" /></Shell>;
}
