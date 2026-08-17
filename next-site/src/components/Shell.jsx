import Header from './Header';
import MobMenu from './MobMenu';
import Footer from './Footer';
import SiteScripts from './SiteScripts';

export default function Shell({ locale, path = '/', children }) {
  return (
    <>
      <Header locale={locale} path={path} />
      <MobMenu locale={locale} path={path} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
      <SiteScripts />
    </>
  );
}
