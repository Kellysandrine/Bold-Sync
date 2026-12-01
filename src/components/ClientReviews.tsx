import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import { fetchClientReviews, hasBackend, type ClientReview } from '@/lib/supabase';

export default function ClientReviews() {
  const [reviews, setReviews] = useState<ClientReview[]>([]);

  useEffect(() => {
    if (!hasBackend) return;
    let active = true;
    fetchClientReviews()
      .then((rows) => { if (active) setReviews(rows); })
      .catch(() => { /* Keep the section hidden until reviews are configured. */ });
    return () => { active = false; };
  }, []);

  if (!reviews.length) return null;
  return (
    <section className="client-reviews" aria-labelledby="client-reviews-heading">
      <div className="client-reviews-inner">
        <div className="client-reviews-heading">
          <span className="kicker-line">Client perspectives</span>
          <h2 className="h-display" id="client-reviews-heading">What clients <span className="serif-em">say.</span></h2>
        </div>
        <div className="client-reviews-grid" data-count={Math.min(reviews.length, 3)}>
          {reviews.map((item) => {
            const initials = item.reviewer.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join('');
            return (
              <figure className="client-review" key={item.id}>
                <Quote className="client-review-icon" size={28} aria-hidden="true" />
                <blockquote><p>{item.quote}</p></blockquote>
                <figcaption>
                  <span className="client-review-initials" aria-hidden="true">{initials}</span>
                  <span><strong>{item.reviewer}</strong>{(item.role || item.company) && <small>{[item.role, item.company].filter(Boolean).join(', ')}</small>}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
