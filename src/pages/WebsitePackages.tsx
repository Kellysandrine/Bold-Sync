import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatStartingPrice, websitePackages } from '@/lib/websitePackages';
import './website-packages.css';

export default function WebsitePackages() {
  return (
    <div className="web-packages">
      <section className="web-pkg-hero">
        <div className="web-pkg-wrap">
          <p className="web-pkg-kicker">BoldSync website packages</p>
          <h1 className="h-display">What should your <span className="serif-em">website do?</span></h1>
          <p>Start with a professional home for your business, build a site that brings in inquiries, or choose one you can update yourself. Available for new websites and redesigns.</p>
          <a className="btn btn-solid web-pkg-button" href="#compare-packages">Compare packages</a>
        </div>
      </section>

      <section className="web-pkg-wrap web-pkg-section" id="compare-packages" aria-labelledby="package-title">
        <h2 className="h-display" id="package-title">Three ways to build with us.</h2>
        <p className="web-pkg-intro">Starting prices are in RWF for design and development. We confirm the scope and final price before work starts.</p>
        <div className="web-pkg-grid">
          {websitePackages.map((pkg) => (
            <article key={pkg.id} className={'web-pkg-card' + (pkg.recommended ? ' web-pkg-featured' : '')}>
              <p className="web-pkg-card-label">{pkg.recommended ? <span>Recommended for service businesses</span> : pkg.title}</p>
              <h3>{pkg.name}</h3>
              <p className="web-pkg-price"><span>From</span><strong>{formatStartingPrice(pkg.price)}</strong></p>
              <p>{pkg.description}</p>
              <ul>{pkg.includes.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>
              <Link aria-label={'Request a quote for ' + pkg.name} className={'btn web-pkg-button ' + (pkg.recommended ? 'btn-solid' : 'btn-ghost')} to={'/contact?package=' + pkg.id}>Request a quote</Link>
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
        <div><h2 id="package-help">Not sure which package fits?</h2><p>Tell us what a customer should be able to do on your site. We’ll help you pick the scope that gets you there.</p></div>
        <Link to="/contact" className="btn btn-solid web-pkg-button">Tell us about your project</Link>
      </section>
    </div>
  );
}
