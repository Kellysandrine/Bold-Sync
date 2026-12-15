import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { analyticsAvailable, saveAnalyticsChoice, trackPage } from '@/lib/analytics';

export function AnalyticsRouting() {
  const { pathname } = useLocation();
  useEffect(() => trackPage(pathname), [pathname]);
  return null;
}

export function AnalyticsPreferences() {
  const { pathname } = useLocation();
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  if (!analyticsAvailable()) return null;
  const choose = (next: 'yes' | 'no') => {
    saveAnalyticsChoice(next);
    trackPage(pathname);
    if (details.current) details.current.open = false;
    summary.current?.focus();
  };

  const buttonStyle = {
    border: '1px solid currentColor',
    borderRadius: '999px',
    minHeight: '44px',
    padding: '0.45rem 0.85rem',
    cursor: 'pointer',
  } as const;

  return (
    <details ref={details} style={{ minWidth: 0, maxWidth: 'min(100%, 26rem)', fontSize: '0.875rem', color: 'inherit' }}>
      <summary ref={summary} style={{ cursor: 'pointer', width: 'fit-content', maxWidth: '100%', marginInline: 'auto', paddingBlock: '0.75rem', textUnderlineOffset: '0.2em' }}>
        <span style={{ textDecoration: 'underline' }}>Analytics preferences</span>
      </summary>
      <div style={{ textAlign: 'left', border: '1px solid rgba(35, 32, 61, .22)', borderRadius: '0.75rem', padding: '0.875rem', lineHeight: 1.5 }}>
        <p style={{ fontSize: 'inherit', lineHeight: 'inherit', margin: '0 0 0.55rem' }}>BoldSync uses Google Analytics, with your permission, to count page visits and completed inquiries. Google uses an analytics cookie and may process measurement data outside Rwanda. We don’t send your inquiry details. You can change your choice here anytime.</p>
        <a style={{ textDecoration: 'underline', textUnderlineOffset: '0.2em' }} href="https://policies.google.com/technologies/partner-sites">How Google uses analytics data</a>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}>
          <button type="button" style={buttonStyle} onClick={() => choose('no')}>Decline analytics</button>
          <button type="button" style={buttonStyle} onClick={() => choose('yes')}>Allow analytics</button>
        </div>
      </div>
    </details>
  );
}
