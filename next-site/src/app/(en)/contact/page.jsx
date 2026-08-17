import Shell from '@/components/Shell';
import ContactPage from '@/views/ContactPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('en');
  return { title: t('contact.pageTitle'), description: t('contact.pageDescription') };
}

export default function Page() {
  return <Shell locale="en" path="/contact/"><ContactPage locale="en" /></Shell>;
}
