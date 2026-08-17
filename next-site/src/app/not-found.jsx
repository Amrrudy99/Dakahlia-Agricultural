import '@/styles/fonts.css';
import '@/styles/site.css';
import '@/styles/pages.css';
import '@/styles/redesign.css';
import '@/styles/theme-final.css';
import '@/styles/theme-figma2.css';
import Shell from '@/components/Shell';
import NotFoundPage from '@/views/NotFoundPage';
import { makeT } from '@/lib/i18n';

// Global not-found → out/404.html. There are per-locale root layouts (in route
// groups), so Next supplies the <html>/<body> wrapper for this page; we render
// only content here (rendering our own <html> would nest and break hydration).
export const metadata = (() => {
  const t = makeT('en');
  return { title: t('notFound.pageTitle'), description: t('notFound.pageDescription') };
})();

export default function NotFound() {
  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <Shell locale="en" path="/404/">
        <NotFoundPage locale="en" />
      </Shell>
    </>
  );
}
