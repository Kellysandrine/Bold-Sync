import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import pages from '../search-pages.json';

const pageTitles = pages as Record<string, string[]>;

export default function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    document.title = pageTitles[path]?.[0] ?? (path.startsWith('/admin') ? 'BoldSync Admin' : pageTitles['/'][0]);
  }, [pathname]);

  return null;
}
