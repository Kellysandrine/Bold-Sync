import { trackInquiry } from '@/lib/analytics';
import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { quoteOptions, websiteQuoteOptions } from '@/lib/quoteOptions';
import { formatStartingPrice, websitePackages } from '@/lib/websitePackages';
import { replyPromise } from '@/data';
import { hasBackend, submitContactMessage } from '@/lib/supabase';

const inbox = 'info@boldsyncrw.com';
const phone = '+250 786 761 225';

export default function Contact() {
  const [params] = useSearchParams();
  const requestedPackage = websitePackages.find((item) => item.id === params.get('package'));
  const allowedServices: readonly string[] = requestedPackage ? websiteQuoteOptions : quoteOptions;
  const requestedService = allowedServices.find((option) => option === params.get('service')) ?? '';
  const emailHref = `mailto:${inbox}` + (requestedPackage ? `?subject=${encodeURIComponent('Website quote: ' + requestedPackage.name)}` : '');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const value = (key: string) => String(formData.get(key) ?? '').trim();
    if (value('extra_contact_note')) {
      form.reset();
      setSubmitted(true);
      return;
    }
    const name = value('name');
    const email = value('email');
    const message = value('message');
    const service = value('project_type');
    if (!name || !email || !service || !message) {
      setError('Enter your name, email, service and project details.');
      return;
    }
    if (/@(?:[a-z0-9-]+\.)*mailinator\.com\.?$/i.test(email)) {
      setError('Please use a regular email address so we can reply to your inquiry.');
      return;
    }
    if (!allowedServices.includes(service)) {
      setError('Please choose one of the available services.');
      return;
    }
    setSubmitting(true);
    setError('');
    const details = [
      ['Service', service], ['Website package', requestedPackage?.name], ['Phone', value('phone')], ['Subject', value('subject')],
      ['Budget (RWF)', value('budget')], ['Timeline', value('timeline')],
      ['Current website', value('existing_website')],
    ].filter(([, detail]) => detail).map(([label, detail]) => `${label}: ${detail}`);
    try {
      await submitContactMessage({ name, email, message: [...details, '', message].join('\n'), form_type: 'project-inquiry' });
      try { trackInquiry(); } catch { /* Analytics must not affect the form. */ }
      form.reset();
      setSubmitted(true);
    } catch {
      setError('We couldn’t send your inquiry. Please try again or email us at ' + inbox + '.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="top">
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker-line">Contact</span>
          <h1 className="h-display">Tell us about<br /><span className="serif-em">your project.</span></h1>
          <p className="section-lead">{replyPromise}</p>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-form-grid">
          <div className="contact-form-wrap">
            <h2>Get a free quote</h2>
            <p className="contact-intro">Tell us what you need. Fields marked * are required.</p>
            {requestedPackage && <p className="contact-intro"><strong>Selected package:</strong> {requestedPackage.name} (from {formatStartingPrice(requestedPackage.price)}). Choose New website or Website redesign below. <Link to="/contact">Need a different service?</Link></p>}
            {!hasBackend && <p className="contact-intro" role="status">Online inquiries are unavailable in this preview. <a href={emailHref}>Email BoldSync instead.</a></p>}
            {submitted ? (
              <div className="form-success" role="status">
                <span className="success-icon"><Check size={22} aria-hidden="true" /></span>
                <h3>Thanks. We received your inquiry.</h3>
                <p>{replyPromise}</p>
                <button type="button" className="form-reset" onClick={() => setSubmitted(false)}>Send another message</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div hidden aria-hidden="true">
                  <input type="text" name="extra_contact_note" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="form-row">
                  <label><span>Full name *</span><input required name="name" autoComplete="name" maxLength={120} placeholder="Your full name" /></label>
                  <label><span>Email address *</span><input required name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" /></label>
                </div>
                <div className="form-row">
                  <label><span>Phone number</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+250 …" /></label>
                  <label><span>Subject</span><input name="subject" maxLength={160} placeholder="What’s your inquiry about?" /></label>
                </div>
                <label>
                  <span>Service of interest *</span>
                  <select required name="project_type" key={`${requestedPackage?.id ?? 'general'}:${requestedService}`} defaultValue={requestedService}>
                    <option value="" disabled>Select a service</option>
                    {allowedServices.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <div className="form-row">
                  <label>
                    <span>Budget range (RWF)</span>
                    <select name="budget" defaultValue="">
                      <option value="">Select a range</option><option>Under 500,000</option>
                      <option>500,000 to under 1,000,000</option><option>1,000,000 to under 2,500,000</option>
                      <option>2,500,000 or more</option><option>Not sure yet</option>
                    </select>
                  </label>
                  <label>
                    <span>Project timeline</span>
                    <select name="timeline" defaultValue="">
                      <option value="">Select a timeline</option><option>Within one month</option>
                      <option>1 to 3 months</option><option>More than 3 months</option><option>Flexible</option>
                    </select>
                  </label>
                </div>
                <label>
                  <span>Current website</span>
                  <input name="existing_website" type="url" placeholder="https://yourcompany.com" maxLength={300} />
                </label>
                <label>
                  <span>Project details *</span>
                  <textarea required name="message" rows={5} maxLength={4000} placeholder="Tell us about your business, what you need and what you want to achieve." />
                </label>
                {error && <p className="form-error" role="alert">{error}</p>}
                <button className="submit-button" type="submit" disabled={submitting || !hasBackend}>
                  {submitting ? 'Sending…' : 'Send message'} <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
          <aside className="contact-aside">
            <h2>Get in touch</h2>
            <p className="contact-intro">You can also reach us directly or visit us in Kigali.</p>
            <div className="contact-aside-item">
              <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
              <div><h3>Call us</h3><a href="tel:+250786761225">{phone}</a></div>
            </div>
            <div className="contact-aside-item">
              <span className="contact-icon"><Mail size={18} aria-hidden="true" /></span>
              <div><h3>Email us</h3><a href={emailHref}>{inbox}</a></div>
            </div>
            <div className="contact-aside-item">
              <span className="contact-icon"><MapPin size={18} aria-hidden="true" /></span>
              <div><h3>Visit us</h3><address><p>16 KG 6 Avenue, Kigali</p><p>Norrsken House Kigali<br />1 KN 78 St, Kigali</p></address></div>
            </div>
            <div className="contact-aside-item">
              <span className="contact-icon"><Clock size={18} aria-hidden="true" /></span>
              <div><h3>Working hours</h3><p>Monday to Friday: 08:00–18:00 CAT</p><p>Closed Saturday and Sunday</p></div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
