import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Studio from '@/pages/Studio';
import WebsitePackages from '@/pages/WebsitePackages';

export function renderSearchPage(route: string) {
  const Page = route === '/studio' ? Studio : route === '/website-packages' ? WebsitePackages : null;
  if (!Page) return '';

  // Use the same public React content and real links that visitors see.
  // The normal client entry replaces this markup and enables interaction.
  return renderToString(
    <StaticRouter location={route}>
      <div className="site-shell">
        <Header />
        <main><Page /></main>
        <Footer />
      </div>
    </StaticRouter>,
  );
}
