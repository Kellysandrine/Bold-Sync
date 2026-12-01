import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { processSteps, faqs, replyPromise } from '@/data';
import { usePortfolio, useServices, useClients } from '@/lib/siteContent';
import ProjectVisual from '@/components/ProjectVisual';
import StudioPhoto from '@/components/StudioPhoto';
import { clientProof } from '@/lib/clientProof';
import { useState } from 'react';
import { Plus } from 'lucide-react';

function QuoteButton({ light = false, large = false }: { light?: boolean; large?: boolean }) {
  return (
    <Link className={`btn ${light ? 'btn-light' : 'btn-solid'} ${large ? 'btn-lg' : ''}`} to="/contact">
      Get a website quote
      <span className="btn-icon"><ArrowUpRight size={large ? 18 : 16} /></span>
    </Link>
  );
}

export default function Home() {
  const { content: selectedWork } = usePortfolio();
  const services = useServices();
  const clients = useClients().flatMap((client) => {
    const proof = clientProof(client.name);
    return proof ? [{ ...client, ...proof }] : [];
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div id="top">
      {/* 1. HERO PANEL */}
      <section className="hero-panel" aria-label="Introduction">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <span className="hero-pill"><MapPin size={13} /> Creative agency · Kigali, Rwanda</span>
          <div className="hero-copy-block">
            <h1 className="hero-title">Where brands<br /><span className="serif-em">come alive.</span></h1>
            <p className="hero-desc">We design and build websites for businesses in Rwanda, with branding and creative design to match.</p>
            <div className="hero-actions">
              <QuoteButton large />
              <a className="btn btn-light btn-lg" href="#selected-work">
                Explore selected work
                <span className="btn-icon"><ArrowUpRight size={18} /></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2a. PROOF STRIP */}
      {clients.length > 0 && <section className="proof-strip">
        <div className="proof-inner">
          <p className="proof-lead">Trusted by businesses across Rwanda.</p>
          <ul className="proof-items">
            {clients.map((client) => (
              <li key={client.name}>
                <Link className="proof-logo" to={`/work/${client.slug}`} aria-label={`View the ${client.name} project`}>
                  <img src={client.image} alt={client.name} loading="lazy" decoding="async" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>}

      {/* 2b. STUDIO INTRO */}
      <section className="studio-intro">
        <div className="studio-grid">
          <StudioPhoto />
          <div className="studio-copy">
            <span className="section-kicker">Who we are</span>
            <h2 className="h-display" style={{ fontSize: 'clamp(38px, 4.6vw, 72px)' }}>Built in Rwanda.<br />Made for <span className="serif-em">the world.</span></h2>
            <p>BoldSync is a creative agency based in Kigali. We work with startups, established businesses, personal brands, and events — designing websites that win customers, and the brand identities that make them memorable.</p>
            <p>Web and graphic design happen under our own roof. When a project needs photography, video, or large print runs, we direct the work and bring in production partners we trust, so the result always matches the design.</p>
            <Link className="btn btn-ghost" to="/studio">
              About the studio
              <span className="btn-icon"><ArrowUpRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. SERVICES BAND */}
      <section className="services-band" id="services">
        <div className="band-head">
          <span className="section-kicker">What we build</span>
          <h2 className="h-display">Three disciplines.<br /><span className="serif-em">One standard.</span></h2>
          <p className="section-lead" style={{ margin: '18px auto 0', color: 'rgba(255,253,249,.72)' }}>Get a tailored quote in RWF once we’ve discussed the scope.</p>
        </div>
        <div className="services-cards">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-card-num">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link className="btn btn-solid" to="/contact">
                Request a quote
                <span className="btn-icon"><ArrowUpRight size={16} /></span>
              </Link>
            </article>
          ))}
        </div>
        <p className="partners-note">We handle web and graphic design directly in-house and collaborate with trusted production partners for photography, video, and printing.</p>
      </section>

      {/* 4. SELECTED WORK */}
      <section className="work-section" id="selected-work">
        <div className="section-heading" style={{ margin: '0 auto 54px', maxWidth: 1360 }}>
          <span className="kicker-line">Selected projects</span>
          <h2 className="h-display" style={{ fontSize: 'clamp(38px, 4.6vw, 72px)' }}>Work made to<br /><span className="serif-em">move things forward.</span></h2>
        </div>
        <div className="work-grid">
          {selectedWork.map((project) => (
            <Link className={`work-item ${project.image || project.mobileImage ? "" : "work-item-text"}`} to={`/work/${project.slug}`} key={project.slug}>
              <ProjectVisual project={project} />
              <div className="work-meta">
                <h3>{project.title}</h3>
                <div className="work-tags">
                  <span>{project.category}</span>
                </div>
                <p>{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="work-more">
          <Link className="btn btn-ghost" to="/work">
            View all work
            <span className="btn-icon"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
      </section>

      {/* 5a. SHOWCASE PANEL */}
      <section className="showcase-section">
        <div className="showcase-inner">
          <div className="showcase-points">
            <div className="showcase-point">
              <span className="num">01</span>
              <h3>Websites built to win customers</h3>
              <p>Clear pages, fast loading, and a simple path from visitor to inquiry — designed mobile-first for how Rwanda browses.</p>
            </div>
            <div className="showcase-point">
              <span className="num">02</span>
              <h3>Brands designed to be remembered</h3>
              <p>Identity systems, social creative, and print collateral that make your business look as good as it works.</p>
            </div>
            <div className="showcase-point">
              <span className="num">03</span>
              <h3>One team, start to launch</h3>
              <p>You deal with one accountable team from first call to handover — with production partners brought in only where they add value.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5b. PROCESS */}
      <section className="process-section">
        <div className="section-heading" style={{ margin: '0 auto 54px', maxWidth: 1360 }}>
          <span className="kicker-line">From brief to launch</span>
          <h2 className="h-display" style={{ fontSize: 'clamp(38px, 4.6vw, 72px)' }}>A clear way<br /><span className="serif-em">forward.</span></h2>
        </div>
        <div className="process-grid">
          {processSteps.map((step) => (
            <div className="process-card" key={step.title}>
              <span className="process-step">{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5c. FAQ (replaces testimonials until approved quotes are supplied) */}
      <section className="faq-section">
        <div className="faq-inner">
          <div>
            <span className="kicker-line">Common questions</span>
            <h2 className="h-display" style={{ fontSize: 'clamp(34px, 3.8vw, 56px)', marginTop: 18 }}>Before you<br /><span className="serif-em">ask.</span></h2>
          </div>
          <div>
            {faqs.map((faq, index) => (
              <div className="faq-item" key={faq.question}>
                <button
                  type="button"
                  className={`faq-question ${openFaq === index ? 'open' : ''}`}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                >
                  {faq.question}
                  <Plus size={20} />
                </button>
                <div className={`faq-answer ${openFaq === index ? 'open' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5d. FINAL CTA */}
      <section className="final-cta">
        <div className="final-cta-inner">
          <span className="section-kicker">Let&apos;s work together</span>
          <h2 className="h-display">Let&apos;s talk about<br /><span className="serif-em">your website.</span></h2>
          <p>{replyPromise}</p>
          <QuoteButton large light />
        </div>
      </section>
    </div>
  );
}
