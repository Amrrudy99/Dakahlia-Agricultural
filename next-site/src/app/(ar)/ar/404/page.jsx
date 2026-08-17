import Shell from '@/components/Shell';
import NotFoundPage from '@/views/NotFoundPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('notFound.pageTitle'), description: t('notFound.pageDescription'), robots: { index: false } };
}

export default function Page() {
  return <Shell locale="ar" path="/404/"><NotFoundPage locale="ar" /></Shell>;
}
