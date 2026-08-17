import Shell from '@/components/Shell';
import HomePage from '@/views/HomePage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('en');
  return { title: t('home.pageTitle'), description: t('home.pageDescription') };
}

export default function Page() {
  return (
    <Shell locale="en" path="/">
      <HomePage locale="en" />
    </Shell>
  );
}
