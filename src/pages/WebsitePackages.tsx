import { Check, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatStartingPrice, websitePackages } from '@/lib/websitePackages';
import './website-packages.css';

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
        <p className="web-pkg-price-note">For new sites and redesigns. One-time design and build prices in RWF. We confirm scope and your final quote before work starts.</p>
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
                  <p className="web-pkg-price"><span>From</span><strong>{formatStartingPrice(pkg.price)}</strong></p>
                  <Link className={'btn web-pkg-button ' + (pkg.recommended ? 'btn-solid' : 'btn-ghost')} to={'/contact?package=' + pkg.id}>{pkg.quoteLabel}</Link>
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
