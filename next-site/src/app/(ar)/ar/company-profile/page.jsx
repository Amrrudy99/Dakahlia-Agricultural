import Shell from '@/components/Shell';
import CompanyProfilePage from '@/views/CompanyProfilePage';
import { makeT } from '@/lib/i18n';

export function generateMetadata() {
  const t = makeT('ar');
  return { title: t('companyProfile.pageTitle'), description: t('companyProfile.pageDescription') };
}

export default function Page() {
  return <Shell locale="ar" path="/company-profile/"><CompanyProfilePage locale="ar" /></Shell>;
}
