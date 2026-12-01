import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Mail, Clock, Briefcase, User } from 'lucide-react';
import { replyPromise } from '@/data';
import { hasBackend, submitContactMessage } from '@/lib/supabase';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(false);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const existingWebsite = formData.get('existing_website') as string;
    const launchDate = formData.get('launch_date') as string;
    const parts = [
      `Project type: ${formData.get('project_type') as string}`,
      existingWebsite ? `Current website: ${existingWebsite}` : '',
      launchDate ? `Target launch date: ${launchDate}` : '',
      '',
      formData.get('message') as string,
    ].filter(Boolean);
    try {
      await submitContactMessage({
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        message: parts.join('\n'),
        form_type: 'project-inquiry',
      });
      setSubmitted(true);
      form.reset();
    } catch {
      setError(true);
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
            {!hasBackend && <p role="status">Online inquiries are unavailable in this preview. <a href="mailto:info@boldsyncrw.com">Email BoldSync instead.</a></p>}
            {submitted ? (
              <div className="form-success">
                <span className="success-icon"><Check size={22} /></span>
                <h3>Thanks — your message is with us.</h3>
                <p>{replyPromise}</p>
                <button type="button" className="form-reset" onClick={() => setSubmitted(false)}>Send another message</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  <span>Do you need a new website, a redesign, or something else? *</span>
                  <select required name="project_type" defaultValue="">
                    <option value="" disabled>Select an option</option>
                    <option>New website</option>
                    <option>Website redesign</option>
                    <option>Branding / graphic design</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label>
                  <span>Your name *</span>
                  <input required name="name" type="text" placeholder="Jane Smith" />
                </label>
                <label>
                  <span>Email address *</span>
                  <input required name="email" type="email" placeholder="jane@company.com" />
                </label>
                <label>
                  <span>Short project description *</span>
                  <textarea required name="message" rows={4} placeholder="What does your business do, and what do you need built?" />
                </label>
                <div className="form-row">
                  <label>
                    <span>Current website (optional)</span>
                    <input name="existing_website" type="url" placeholder="https://yourcompany.com" />
                  </label>
                  <label>
                    <span>Target launch date (optional)</span>
                    <input name="launch_date" type="date" />
                  </label>
                </div>
                {error && <p className="form-error">Something went wrong. Please try again in a moment.</p>}
                <button className="submit-button" type="submit" disabled={submitting || !hasBackend}>
                  {submitting ? 'Sending...' : 'Send it our way'} <ArrowUpRight size={17} />
                </button>
              </form>
            )}
          </div>
          <div className="contact-aside">
            <div className="contact-aside-item">
              <Mail size={20} />
              <div>
                <h3>Prefer email?</h3>
                <a href="mailto:info@boldsyncrw.com">info@boldsyncrw.com</a>
                <p>For new business, project inquiries, and collaboration ideas.</p>
              </div>
            </div>
            <div className="contact-aside-item">
              <Clock size={20} />
              <div>
                <h3>Reply time</h3>
                <p>{replyPromise}</p>
              </div>
            </div>
            <div className="contact-aside-item">
              <Briefcase size={20} />
              <div>
                <h3>Careers</h3>
                <a href="mailto:careers@boldsyncrw.com">careers@boldsyncrw.com</a>
                <p>Want to work with us full time? Start here.</p>
              </div>
            </div>
            <div className="contact-aside-item">
              <User size={20} />
              <div>
                <h3>Freelance collaborations</h3>
                <a href="mailto:freelancers@boldsyncrw.com">freelancers@boldsyncrw.com</a>
                <p>Photographers, videographers, and print partners — introduce yourself.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
