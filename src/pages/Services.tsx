import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Globe, Layers3, RefreshCw, Sparkles } from 'lucide-react';
import { replyPromise, webOptions } from '@/data';
import { useServices } from '@/lib/siteContent';
import { quoteLink } from '@/lib/quoteOptions';

const categories = {
  '01': { id: 'web-design-development', label: 'Websites', icon: Globe },
  '02': { id: 'creative-direction', label: 'Creative', icon: Sparkles },
  '03': { id: 'branding-printing', label: 'Branding & printing', icon: Layers3 },
} as const;

const slugify = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

export default function Services() {
  const services = useServices();
  const featured = services.find((service) => service.number === '01');
  const supporting = services.filter((service) => service.number !== '01');
  const websiteDeliverables = featured?.deliverables.filter((value) => !/^(build a new website|redesign an existing website)$/i.test(value.trim()));

  return (
    <div id="top" className="services-redesign">
      <section className="service-masthead" aria-labelledby="service-page-title">
        <div className="service-masthead-content">
          <span className="section-kicker">Services · Kigali, Rwanda</span>
          <h1 className="h-display" id="service-page-title">Websites that help customers <span className="serif-em">choose you.</span></h1>
          <p>We design and build websites for businesses in Rwanda. When you need branding, content or print to match, we can help with that too.</p>
          <a className="btn btn-solid" href="#web-design-development">Explore website services <span className="btn-icon"><ArrowUpRight size={16} aria-hidden="true" /></span></a>
        </div>
        <figure className="service-masthead-proof">
          <div className="service-browser-chrome" aria-hidden="true"><span /><span /><span /></div>
          <img src="/images/portfolio/win-desktop.webp" alt="World Intermedia Network website built by BoldSync" width="1280" height="780" decoding="async" />
          <figcaption><span>Selected work · World Intermedia Network</span><Link to="/work/world-intermedia-network">View project <ArrowUpRight size={15} aria-hidden="true" /></Link></figcaption>
        </figure>
      </section>

      <nav className="service-jumps" aria-label="Jump to a service">
        {Object.entries(categories).map(([number, item]) => services.some((service) => service.number === number) && (
          <a href={`#${item.id}`} key={number}><item.icon size={16} aria-hidden="true" /> {item.label} <ArrowUpRight size={14} aria-hidden="true" /></a>
        ))}
      </nav>

      {featured && (
        <section className="service-feature" id={categories['01'].id} aria-labelledby="service-feature-title">
          <div className="service-feature-heading">
            <div><span className="kicker-line">01 / Websites</span><h2 className="h-display" id="service-feature-title">{featured.title}</h2></div>
            <p>{featured.description}</p>
          </div>
          <div className="service-paths">
            {webOptions.map((option, index) => {
              const Icon = index === 0 ? Globe : RefreshCw;
              return (
                <article className="service-path" key={option.title}>
                  <span className="service-icon"><Icon size={21} aria-hidden="true" /></span>
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                  <Link className="service-text-link" to={quoteLink(index === 0 ? 'New website' : 'Website redesign')}>
                    {index === 0 ? 'Get a new website quote' : 'Get a redesign quote'} <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
          <div className="service-package-action">
            <Link className="btn btn-ghost" to="/website-packages">View website packages <span className="btn-icon"><ArrowUpRight size={16} aria-hidden="true" /></span></Link>
          </div>
          {websiteDeliverables && websiteDeliverables.length > 0 && (
            <div className="service-includes">
              <h3>What you get</h3>
              <ul>{websiteDeliverables.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
            </div>
          )}
        </section>
      )}

      {supporting.length > 0 && (
        <section className="service-support" aria-labelledby="service-support-title">
          <header><span className="kicker-line">Beyond the website</span><h2 className="h-display" id="service-support-title">Show up consistently <span className="serif-em">everywhere.</span></h2></header>
          <div className="service-support-grid">
            {supporting.map((service) => {
              const creative = service.number === '02';
              const entry = categories[service.number as keyof typeof categories];
              const Icon = entry?.icon ?? Layers3;
              return (
                <article className="service-support-card" id={entry?.id ?? slugify(service.title)} key={service.number}>
                  <span className="service-icon"><Icon size={21} aria-hidden="true" /></span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul aria-label="Deliverables">{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
                  <div className="service-support-links">
                    <Link className="service-text-link" to={quoteLink('Branding & design')}>{creative ? 'Ask about creative design' : 'Ask about branding'} <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    <Link className="service-text-link" to={quoteLink(creative ? 'Photography & video' : 'Printing')}>{creative ? 'Ask about photo or video' : 'Ask about printing'} <ArrowUpRight size={17} aria-hidden="true" /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      <section className="final-cta" style={{ paddingTop: 0 }}>
        <div className="final-cta-inner">
          <span className="section-kicker">Start a project</span>
          <h2 className="h-display">Not sure where <span className="serif-em">to start?</span></h2>
          <p>Tell us what you want to achieve. {replyPromise}</p>
          <Link className="btn btn-light btn-lg" to="/contact">Tell us about your project <span className="btn-icon"><ArrowUpRight size={18} /></span></Link>
        </div>
      </section>
    </div>
  );
}
