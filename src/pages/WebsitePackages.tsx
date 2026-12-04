import { Check, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatStartingPrice, websitePackages } from '@/lib/websitePackages';
import { agreementsEnabled } from '@/lib/agreements';
import './website-packages.css';

const comparisonRows = [
  { label: 'Starting price (excl. tax)', value: (pkg: (typeof websitePackages)[number]) => new Intl.NumberFormat('en').format(pkg.price) },
  { label: 'How customers reach you', value: (pkg: (typeof websitePackages)[number]) => pkg.inquiry },
  { label: 'Website visitor tracking', value: (pkg: (typeof websitePackages)[number]) => pkg.analytics },
  { label: 'Make your own updates', value: (pkg: (typeof websitePackages)[number]) => pkg.selfEditing },
  { label: 'Pages included', value: (pkg: (typeof websitePackages)[number]) => `Up to ${pkg.pages}` },
] as const;

export default function WebsitePackages() {
  return (
    <div className="web-packages">
      <section className="web-pkg-wrap web-pkg-section" id="compare-packages" aria-labelledby="package-title">
        <header className="web-pkg-heading">
          <div>
            <p className="web-pkg-kicker">BoldSync website packages</p>
            <h1 className="h-display" id="package-title"><span>Plans &amp;</span><br />{' '}Pricing</h1>
          </div>
          <p className="web-pkg-intro"><strong>What should your website do for your business?</strong> Choose based on how customers find you, what you need to quote a job, and who’ll keep the site updated.</p>
        </header>
        <p className="web-pkg-price-note">For new sites and redesigns. One-time design and build prices in RWF, excluding tax. We confirm scope, applicable tax and your final total before work starts.</p>
        <div className="web-pkg-grid">
          {websitePackages.map((pkg) => (
            <article key={pkg.id} className={'web-pkg-card web-pkg-' + pkg.id + (pkg.recommended ? ' web-pkg-featured' : '')}>
              <div className="web-pkg-card-inner">
                <div className="web-pkg-card-copy">
                  <div className="web-pkg-card-meta"><h2>{pkg.name}</h2>{pkg.recommended && <span>Best for quote requests</span>}</div>
                  <p className="web-pkg-card-title">{pkg.title}</p>
                  <p className="web-pkg-card-description">{pkg.description}</p>
                </div>
                <div className="web-pkg-card-buy">
                  <p className="web-pkg-price"><span>From</span><strong>{formatStartingPrice(pkg.price)}</strong><span>excl. tax</span></p>
                  <Link className={'btn web-pkg-button ' + (pkg.recommended ? 'btn-solid' : 'btn-ghost')} to={(agreementsEnabled ? '/website-quote?package=' : '/contact?package=') + pkg.id}>{agreementsEnabled ? 'Review this package' : pkg.quoteLabel}</Link>
                </div>
              </div>
              <ul className="web-pkg-desktop-includes">{pkg.includes.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>
              <details className="web-pkg-mobile-includes">
                <summary aria-label={'What’s included in ' + pkg.name}>What’s included <ChevronDown size={16} aria-hidden="true" /></summary>
                <ul>{pkg.includes.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>
              </details>
            </article>
          ))}
        </div>
        <section className="web-pkg-comparison" aria-labelledby="web-pkg-comparison-title">
          <h2 id="web-pkg-comparison-title">Compare what you get.</h2>
          <p>Stick with Starter if a call or WhatsApp is enough. Choose Business if you need specific details to quote a job. Go with Self-Editing if you’ll be updating services or projects regularly.</p>
          <div className="web-pkg-table-frame">
            <table aria-labelledby="web-pkg-comparison-title" role="table">
              <thead role="rowgroup">
                <tr role="row">
                  <td className="web-pkg-table-corner" role="cell" aria-hidden="true" />
                  {websitePackages.map((pkg) => <th className={pkg.recommended ? 'web-pkg-table-featured' : undefined} scope="col" role="columnheader" key={pkg.id}>{pkg.shortName}</th>)}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {comparisonRows.map((row) => (
                  <tr role="row" key={row.label}>
                    <th scope="row" role="rowheader">{row.label}</th>
                    {websitePackages.map((pkg) => <td role="cell" className={pkg.recommended ? 'web-pkg-table-featured' : undefined} key={pkg.id}>{row.value(pkg)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <div className="web-pkg-notes">
          <div>
            <h3>Included in every package</h3>
            <p>You’ll get a private preview link before launch and up to two rounds of revisions on the agreed scope. Each round is one combined set of feedback.</p>
          </div>
          <div>
            <h3>Quoted separately</h3>
            <p>Domain and hosting, full website copywriting, ongoing maintenance, e-commerce, online payments, and custom integrations.</p>
          </div>
        </div>
      </section>

      <section className="web-pkg-wrap web-pkg-bottom" aria-labelledby="package-help">
        <div><h2 id="package-help">Not sure which package fits?</h2><p>Tell us what you sell and what a customer should do next after landing on your site. We’ll recommend a scope for that job.</p></div>
        <Link to="/contact" className="btn btn-solid web-pkg-button">Tell us about your project</Link>
      </section>
    </div>
  );
}
