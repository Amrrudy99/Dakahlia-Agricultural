import Shell from '@/components/Shell';
import HomePage from '@/views/HomePage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('home.pageTitle'), description: t('home.pageDescription') };
}

export default function Page() {
  return (
    <Shell locale="ar" path="/">
      <HomePage locale="ar" />
    </Shell>
  );
}
