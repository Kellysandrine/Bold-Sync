import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { renderSearchPage } from '../dist-ssr/search-entry.js';

const pages = JSON.parse(await readFile('src/search-pages.json', 'utf8'));
const origin = 'https://www.boldsyncrw.com';
const source = await readFile('dist/index.html', 'utf8');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const rewrite = ({ route, title, description }) => {
  let html = source.replace(/<title>[^<]*<\/title>/, () => '<title>' + escape(title) + '</title>');
  for (const [key, value] of Object.entries({
    description, 'og:title': title, 'og:description': description,
    'twitter:title': title, 'twitter:description': description,
  })) {
    const field = new RegExp('(<meta (?:name|property)="' + key + '" content=")[^"]*(")');
    if (!field.test(html)) throw new Error('Missing metadata tag: ' + key);
    html = html.replace(field, (_, before, after) => before + escape(value) + after);
  }
  if (route !== '/') html = html.replace(/\s*<script type="application\/ld\+json" id="site-identity">[^<]*<\/script>/, '');
  if (route) {
    const url = escape(origin + route);
    html = html.replace('</head>', () =>
      '  <link rel="canonical" href="' + url + '" />\n' +
      '  <meta property="og:url" content="' + url + '" />\n</head>'
    );
    const markup = renderSearchPage(route);
    if (markup) {
      const target = '<div id="root"></div>';
      if (!html.includes(target) || !/<h1\b/.test(markup)) {
        throw new Error('Missing initial page markup for ' + route);
      }
      html = html.replace(target, () => '<div id="root">' + markup + '</div>');
    }
  }
  return html;
};

const folder = 'dist/search-pages';
await mkdir(folder, { recursive: true });
for (const [route, [title, description]] of Object.entries(pages)) {
  const file = route === '/' ? 'dist/index.html' : folder + '/' + route.slice(1).replaceAll('/', '--') + '.html';
  await writeFile(file, rewrite({ route, title, description }));
}
await writeFile(folder + '/fallback.html', rewrite({ route: null, title: pages['/'][0], description: pages['/'][1] }));
