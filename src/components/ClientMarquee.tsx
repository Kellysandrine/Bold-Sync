import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { approvedClientLogos } from '@/lib/clientProof';

function LogoGroup({ clone = false }: { clone?: boolean }) {
  return (
    <ul className={`proof-items${clone ? ' proof-items-clone' : ''}`} role="list" aria-hidden={clone || undefined}>
      {approvedClientLogos.map(({ name, image }) => (
        <li className={`proof-logo${name === 'KRAFT' ? ' proof-logo-kraft' : /kics|mass-tech|fuureshiii|win-fitted/.test(image) ? ' proof-logo-wide' : '' }`} key={name}>
          <img src={image} alt={clone ? '' : name} decoding="async" draggable={false} />
        </li>
      ))}
    </ul>
  );
}

export default function ClientMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="proof-strip" aria-labelledby="client-proof-heading">
      <h2 className="h-display proof-lead" id="client-proof-heading">Trusted by businesses <span className="serif-em">across Rwanda.</span></h2>
      <div className="proof-inner">
        <div className="proof-header">
          <button className="proof-motion" type="button" aria-label={paused ? 'Play logo animation' : 'Pause logo animation'}
            onClick={() => setPaused((value) => !value)}>
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          </button>
        </div>
        <div className="proof-viewport" data-paused={paused}>
          <div className="proof-track">
            <LogoGroup />
            <LogoGroup clone />
          </div>
        </div>
      </div>
    </section>
  );
}
