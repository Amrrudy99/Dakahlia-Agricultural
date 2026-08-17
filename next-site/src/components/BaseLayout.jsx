import '@/styles/site.css';
import '@/styles/pages.css';
import '@/styles/redesign.css';
import '@/styles/theme-final.css';
import '@/styles/theme-figma2.css';
import { dir } from '@/lib/i18n';

const FONTS = 'https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@300;400;500;600;700;800&display=swap';

export default function BaseLayout({ locale, children }) {
  return (
    <html lang={locale} dir={dir(locale)}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/assets/dakahlia-logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={FONTS} rel="stylesheet" />
      </head>
      <body className="has-hero">
        <a className="skip" href="#main">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
