import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Target, Telescope } from 'lucide-react';
import StudioPhoto from '@/components/StudioPhoto';
import { fetchTeamValues, hasBackend, type TeamValue } from '@/lib/supabase';
import { teamValues as fallbackValues, missionVision } from '@/data';

export default function Studio() {
  const [values, setValues] = useState<TeamValue[]>(fallbackValues as unknown as TeamValue[]);

  useEffect(() => {
    if (!hasBackend) return;
    fetchTeamValues().then(setValues).catch(() => {});
  }, []);

  return (
    <div id="top">
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker-line">The studio</span>
          <h1 className="h-display">Built in Rwanda.<br />Made for <span className="serif-em">the world.</span></h1>
          <p className="section-lead">BoldSync is an independent creative agency established in {missionVision.established}, helping brands across Africa and beyond stand out, connect deeply, and grow faster.</p>
        </div>
      </section>

      <section className="studio-intro" style={{ paddingTop: 20 }}>
        <div className="studio-grid">
          <StudioPhoto />
          <div className="studio-copy">
            <span className="section-kicker">Who we are</span>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(28px, 3.2vw, 46px)', letterSpacing: '-.04em', margin: '0 0 20px' }}>A creative agency for ambitious businesses.</h2>
            <p>We bring together three disciplines under one roof: web design &amp; development, creative direction, and branding &amp; printing. We design and build websites and create graphic design in-house, and collaborate with trusted production and print partners for photography, video, and print runs.</p>
            <Link className="btn btn-solid" to="/contact">
              Get a website quote
              <span className="btn-icon"><ArrowUpRight size={16} /></span>
            </Link>
          </div>
        </div>
        <div className="studio-purpose">
          <article>
            <Target size={24} aria-hidden="true" />
            <h2>Our mission</h2>
            <p>{missionVision.mission}</p>
          </article>
          <article>
            <Telescope size={24} aria-hidden="true" />
            <h2>Our vision</h2>
            <p>{missionVision.vision}</p>
          </article>
        </div>
      </section>

      <section className="process-section" style={{ paddingTop: 40 }}>
        <div className="section-heading" style={{ margin: '0 auto 54px', maxWidth: 1360 }}>
          <span className="kicker-line">What we believe</span>
          <h2 className="h-display" style={{ fontSize: 'clamp(34px, 4vw, 64px)' }}>Great work has<br />a <span className="serif-em">pulse.</span></h2>
        </div>
        <div className="process-grid">
          {values.map((value) => (
            <div className="process-card" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-inner">
          <span className="section-kicker">Let&apos;s work together</span>
          <h2 className="h-display">Let&apos;s talk about<br /><span className="serif-em">your website.</span></h2>
          <p>Tell us what you have in mind and we&apos;ll reply within two business days.</p>
          <Link className="btn btn-light btn-lg" to="/contact">
            Get a website quote
            <span className="btn-icon"><ArrowUpRight size={18} /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
