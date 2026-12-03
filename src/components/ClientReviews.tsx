import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote, X } from 'lucide-react';
import { fetchClientReviews, hasBackend, type ClientReview } from '@/lib/supabase';

const NARROW = '(max-width: 690px)';
const WIDE = '(min-width: 1024px)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const ROTATION_DELAY = 10000;
const EXCERPT_LIMIT = 155;

function useMediaMatch(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);

  return matches;
}

function reviewExcerpt(quote: string) {
  const compact = quote.trim().replace(/\s+/gu, ' ');
  const characters = Array.from(compact);
  if (characters.length <= EXCERPT_LIMIT) return null;
  const prefix = characters.slice(0, EXCERPT_LIMIT).join('');
  const sentences = [...prefix.matchAll(/[.!?](?=\s)/gu)];
  const last = sentences[sentences.length - 1]?.index;
  if (last !== undefined && last >= 75) return prefix.slice(0, last + 1);
  const wordBoundary = prefix.lastIndexOf(' ');
  return (wordBoundary > 0 ? prefix.slice(0, wordBoundary) : prefix).trimEnd() + '…';
}

function ReviewCard({ item, tone, hidden, parked, onReadMore }: {
  item: ClientReview;
  tone: number;
  hidden: boolean;
  parked: boolean;
  onReadMore: (review: ClientReview, opener: HTMLButtonElement) => void;
}) {
  const initials = item.reviewer.trim().split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join('');

  const excerpt = reviewExcerpt(item.quote);

  return (
    <figure className="client-review" data-tone={tone} data-parked={parked || undefined} aria-hidden={hidden || undefined}>
      <Quote className="client-review-icon" size={19} aria-hidden="true" />
      <div className="client-review-body">
        <blockquote><p>{excerpt ?? item.quote}</p></blockquote>
        {excerpt && (
          <button
            className="client-review-read-more"
            type="button"
            disabled={hidden}
            aria-label={'Read more: ' + item.reviewer + "'s review"}
            aria-haspopup="dialog"
            onClick={(event) => onReadMore(item, event.currentTarget)}
          >Read more <ChevronRight size={15} aria-hidden="true" /></button>
        )}
      </div>
      <figcaption>
        <span className="client-review-initials" aria-hidden="true">{initials}</span>
        <span>
          <strong>{item.reviewer}</strong>
          {(item.role || item.company) && <small>{[item.role, item.company].filter(Boolean).join(', ')}</small>}
        </span>
      </figcaption>
    </figure>
  );
}

function ReviewCarousel({ reviews, perView, reducedMotion }: {
  reviews: ClientReview[];
  perView: number;
  reducedMotion: boolean;
}) {
  const count = reviews.length;
  const canLoop = count > perView;
  const wrap = (index: number) => (index + count) % count;
  const [cursor, setCursor] = useState({ index: 0, moving: false, direction: 1 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pageHidden, setPageHidden] = useState(() => document.hidden);
  const [inView, setInView] = useState(false);
  const [selectedReview, setSelectedReview] = useState<ClientReview | null>(null);
  const reviewDialog = useRef<HTMLDialogElement>(null);
  const dialogClose = useRef<HTMLButtonElement>(null);
  const dialogOpener = useRef<HTMLButtonElement | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const moving = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const position = canLoop ? perView + cursor.index : 0;
  const playing = canLoop && !reducedMotion && !paused && !hovered && !pageHidden && inView && !selectedReview;

  useLayoutEffect(() => {
    moving.current = false;
    setCursor((prev) => {
      const index = (prev.index + count) % count;
      return prev.moving || index !== prev.index ? { ...prev, index, moving: false } : prev;
    });
  }, [count, perView]);

  useEffect(() => {
    const update = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    if (!viewport.current || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = reviewDialog.current;
    if (selectedReview && dialog && !dialog.open) {
      dialog.showModal();
      dialogClose.current?.focus();
    }
  }, [selectedReview]);

  function openReview(item: ClientReview, opener: HTMLButtonElement) {
    dialogOpener.current = opener;
    setSelectedReview(item);
  }

  function afterReviewClose() {
    setSelectedReview(null);
    const opener = dialogOpener.current;
    dialogOpener.current = null;
    if (opener?.isConnected && !opener.disabled && !opener.closest('[aria-hidden="true"]')) opener.focus({ preventScroll: true });
    else viewport.current?.focus({ preventScroll: true });
  }

  const go = (direction: 1 | -1) => {
    if (!canLoop || moving.current) return;
    if (reducedMotion) {
      setCursor((prev) => ({ index: wrap(prev.index + direction), moving: false, direction }));
      return;
    }
    moving.current = true;
    setCursor((prev) => ({ index: prev.index + direction, moving: true, direction }));
  };

  const finishMove = () => {
    if (!moving.current) return;
    moving.current = false;
    setCursor((prev) => ({ ...prev, index: (prev.index + count) % count, moving: false }));
  };

  useEffect(() => {
    if (!cursor.moving) return;
    const timer = window.setTimeout(() => {
      moving.current = false;
      setCursor((prev) => ({ ...prev, index: (prev.index + count) % count, moving: false }));
    }, 560);
    return () => window.clearTimeout(timer);
  }, [count, cursor.moving]);

  useEffect(() => {
    if (!playing || cursor.moving) return;
    const timer = window.setTimeout(() => {
      moving.current = true;
      setCursor((prev) => ({ index: prev.index + 1, moving: true, direction: 1 }));
    }, ROTATION_DELAY);
    return () => window.clearTimeout(timer);
  }, [playing, cursor.index, cursor.moving, perView]);

  function goManually(direction: 1 | -1) {
    setPaused(true);
    go(direction);
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (reviewDialog.current?.open || !canLoop || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    goManually(event.key === 'ArrowLeft' ? -1 : 1);
  }

  function handleSwipeEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const end = event.changedTouches[0];
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.3) goManually(dx < 0 ? 1 : -1);
  }

  const originals = reviews.map((item, index) => ({ item, index, key: item.id }));
  // The padded track gives the boundary animation a real destination. Only the
  // current visual cards are exposed to assistive technology, never duplicate copies.
  const slides = canLoop ? [
    ...originals.slice(-perView).map((slide) => ({ ...slide, key: `before-${slide.key}` })),
    ...originals,
    ...originals.slice(0, perView).map((slide) => ({ ...slide, key: `after-${slide.key}` })),
  ] : originals;
  const visibleNumbers = Array.from({ length: perView }, (_, offset) => wrap(cursor.index + offset) + 1);
  const first = visibleNumbers[0];
  const last = visibleNumbers[perView - 1];
  const status = perView === 1
    ? `Review ${first} of ${count}`
    : first < last
      ? `Reviews ${first}–${last} of ${count}`
      : `Reviews ${visibleNumbers.slice(0, -1).join(', ')} and ${last} of ${count}`;
  const isShowing = (trackIndex: number, start: number) => trackIndex >= start && trackIndex < start + perView;
  const previousPosition = position - cursor.direction;
  const trackStyle = { '--review-position': -position, '--review-per-view': perView } as CSSProperties;

  return (
    <div
      className="client-reviews-carousel"
      data-single={count === 1 || undefined}
      role={canLoop ? 'group' : undefined}
      aria-roledescription={canLoop ? 'carousel' : undefined}
      aria-label={canLoop ? 'Client reviews' : undefined}
      onKeyDown={handleKeys}
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible')) setPaused(true);
      }}
    >
      <div
        className="client-reviews-viewport"
        ref={viewport}
        tabIndex={-1}
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false); }}
        onTouchStart={canLoop ? (event) => {
          const start = event.touches[0];
          setPaused(true);
          touchStart.current = event.touches.length === 1 && start ? { x: start.clientX, y: start.clientY } : null;
        } : undefined}
        onTouchEnd={canLoop ? handleSwipeEnd : undefined}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <div
          className={`client-reviews-track${cursor.moving && !reducedMotion ? ' is-moving' : ''}`}
          style={trackStyle}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === 'transform') finishMove();
          }}
        >
          {slides.map(({ item, index, key }, trackIndex) => (
            <ReviewCard
              item={item}
              tone={index % 3}
              hidden={canLoop && !isShowing(trackIndex, position)}
              parked={canLoop && !isShowing(trackIndex, position) && !(cursor.moving && isShowing(trackIndex, previousPosition))}
              onReadMore={openReview}
              key={key}
            />
          ))}
        </div>
      </div>
      {canLoop && (
        <div className="client-review-controls">
          <span aria-live={playing ? 'off' : 'polite'} aria-atomic="true">{status}</span>
          <div className="client-review-buttons">
            {!reducedMotion && (
              <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Start automatic rotation' : 'Pause automatic rotation'}>
                {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
            )}
            <button type="button" onClick={() => goManually(-1)} aria-label="Previous review"><ChevronLeft size={21} aria-hidden="true" /></button>
            <button type="button" onClick={() => goManually(1)} aria-label="Next review"><ChevronRight size={21} aria-hidden="true" /></button>
          </div>
        </div>
      )}
      <dialog
        className="client-review-dialog"
        ref={reviewDialog}
        onClose={afterReviewClose}
        onClick={(event) => { if (event.target === event.currentTarget) reviewDialog.current?.close(); }}
        aria-labelledby="client-review-dialog-title"
      >
        {selectedReview && (
          <div className="client-review-dialog-content">
            <header className="client-review-dialog-head">
              <div>
                <span className="kicker-line">Client review</span>
                <h3 id="client-review-dialog-title">{selectedReview.reviewer}</h3>
                {(selectedReview.role || selectedReview.company) && (
                  <p>{[selectedReview.role, selectedReview.company].filter(Boolean).join(', ')}</p>
                )}
              </div>
              <button ref={dialogClose} type="button" onClick={() => reviewDialog.current?.close()} aria-label="Close full review">
                <X size={22} aria-hidden="true" />
              </button>
            </header>
            <blockquote><p>{selectedReview.quote}</p></blockquote>
          </div>
        )}
      </dialog>
    </div>
  );
}

export default function ClientReviews() {
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const narrow = useMediaMatch(NARROW);
  const wide = useMediaMatch(WIDE);
  const reducedMotion = useMediaMatch(REDUCED_MOTION);

  useEffect(() => {
    if (!hasBackend) return;
    let active = true;
    fetchClientReviews()
      .then((rows) => { if (active) setReviews(rows); })
      .catch(() => { /* Keep the section hidden until reviews are configured. */ });
    return () => { active = false; };
  }, []);

  if (!reviews.length) return null;
  const perView = Math.min(narrow ? 1 : wide ? 4 : 2, reviews.length);

  return (
    <section className="client-reviews" aria-labelledby="client-reviews-heading">
      <div className="client-reviews-inner">
        <div className="client-reviews-heading">
          <span className="kicker-line">Client perspectives</span>
          <h2 className="h-display" id="client-reviews-heading">What clients <span className="serif-em">say.</span></h2>
        </div>
        <ReviewCarousel reviews={reviews} perView={perView} reducedMotion={reducedMotion} />
      </div>
    </section>
  );
}
