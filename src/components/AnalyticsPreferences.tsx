import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { analyticsAvailable, analyticsChoice, saveAnalyticsChoice, trackPage } from '@/lib/analytics';

export function AnalyticsRouting() {
  const { pathname } = useLocation();
  useEffect(() => trackPage(pathname), [pathname]);
  return null;
}

export function AnalyticsPreferences() {
  const { pathname } = useLocation();
  const [choice, setChoice] = useState(analyticsChoice);
  const [open, setOpen] = useState(false);
  if (!analyticsAvailable()) return null;
  const choose = (next: 'yes' | 'no') => {
    saveAnalyticsChoice(next);
    setChoice(analyticsChoice());
    trackPage(pathname);
    setOpen(false);
  };
  if (choice && !open) return <button type="button" onClick={() => setOpen(true)}>Analytics preferences</button>;
  return (
    <div aria-label="Analytics preferences">
      <p>BoldSync uses Google Analytics, with your permission, to count page visits and completed inquiries. Google uses an analytics cookie and may process measurement data outside Rwanda. We don’t send your inquiry details. You can change your choice here anytime.</p>
      <a href="https://policies.google.com/technologies/partner-sites">How Google uses analytics data</a>{' '}
      <button type="button" onClick={() => choose('no')}>Decline analytics</button>{' '}
      <button type="button" onClick={() => choose('yes')}>Allow analytics</button>
    </div>
  );
}
