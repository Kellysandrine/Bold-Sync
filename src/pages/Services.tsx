import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { replyPromise, webOptions } from '@/data';
import { useServices } from '@/lib/siteContent';

export default function Services() {
  const services = useServices();
  return (
    <div id="top">
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker-line">What we build</span>
          <h1 className="h-display">Websites, creative,<br /><span className="serif-em">branding.</span></h1>
          <p className="section-lead">We design and build websites for businesses in Rwanda, with branding and creative design to match. Web and graphic design are handled directly by our team; photography, video, and print production are delivered with trusted partners.</p>
        </div>
      </section>

      <section className="service-sections">
        {services.map((service) => (
          <article className={`service-section-card ${service.tone}`} id={service.title.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')} key={service.number}>
            <div>
              <span className="service-card-num">{service.number} — {service.title}</span>
              <h2>{service.title}</h2>
              <p className="section-lead">{service.description}</p>
              {service.number === '01' && (
                <div className="service-options">
                  {webOptions.map((option) => (
                    <div className="service-option" key={option.title}>
                      <h4>{option.title}</h4>
                      <p>{option.description}</p>
                    </div>
                  ))}
                </div>
              )}
              <Link className="btn btn-solid" to="/contact">
                Request a quote
                <span className="btn-icon"><ArrowUpRight size={16} /></span>
              </Link>
            </div>
            <div>
              <h4 style={{ color: 'var(--navy)', fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 16 }}>What you get</h4>
              <ul className="expect-list">
                {service.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {service.number !== '01' && (
                <p className="partners-note-inline">Delivered with trusted production partners, directed by BoldSync from brief to final delivery.</p>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="final-cta" style={{ paddingTop: 0 }}>
        <div className="final-cta-inner">
          <span className="section-kicker">Let&apos;s work together</span>
          <h2 className="h-display">Let&apos;s talk about<br /><span className="serif-em">your website.</span></h2>
          <p>{replyPromise}</p>
          <Link className="btn btn-light btn-lg" to="/contact">
            Get a website quote
            <span className="btn-icon"><ArrowUpRight size={18} /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
