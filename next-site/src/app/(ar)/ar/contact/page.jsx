import Shell from '@/components/Shell';
import ContactPage from '@/views/ContactPage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('contact.pageTitle'), description: t('contact.pageDescription') };
}

export default function Page() {
  return <Shell locale="ar" path="/contact/"><ContactPage locale="ar" /></Shell>;
}
