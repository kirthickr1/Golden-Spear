import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  PenLine,
  ShieldCheck,
  Settings,
  RefreshCw,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { GoogleConnectModal } from './GoogleConnectModal';
import './GoogleReviews.css';

const FRONTEND_REFRESH_MS = 5 * 60 * 1000;

function GoogleGMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function StarRow({ rating, size = 16 }) {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
  return (
    <div className="greviews__stars" aria-label={`${safeRating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const filled = starIndex <= Math.round(safeRating);
        return (
          <Star
            key={starIndex}
            size={size}
            className={filled ? 'greviews__star is-filled' : 'greviews__star'}
            fill={filled ? 'currentColor' : 'none'}
          />
        );
      })}
    </div>
  );
}

function formatReviewDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function ReviewerAvatar({ name, photoUrl }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = (name || 'G').trim().charAt(0).toUpperCase();

  if (!photoUrl || imgFailed) {
    return (
      <span className="greview-card__avatar-fallback" aria-hidden="true">
        {initial}
      </span>
    );
  }

  return (
    <img
      src={photoUrl}
      alt={name}
      className="greview-card__avatar"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
    />
  );
}

export function GoogleReviews() {
  const [reviewData, setReviewData] = useState({
    configured: false,
    connected: false,
    averageRating: null,
    totalReviewCount: 0,
    reviews: [],
    lastSyncedAt: null,
    statusMessage: null,
    reviewsUrl: CONTACT_INFO.googleReviewsUrl,
    writeReviewUrl: CONTACT_INFO.googleWriteReviewUrl,
  });
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const trackRef = useRef(null);

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch('/api/reviews');
      if (!res.ok) throw new Error('Reviews service unavailable');
      const data = await res.json();
      setReviewData((prev) => ({
        ...prev,
        ...data,
        reviews: Array.isArray(data.reviews) ? data.reviews : [],
        reviewsUrl: data.reviewsUrl || CONTACT_INFO.googleReviewsUrl,
        writeReviewUrl: data.writeReviewUrl || CONTACT_INFO.googleWriteReviewUrl,
      }));
    } catch {
      setReviewData((prev) => ({
        ...prev,
        reviews: [],
        statusMessage:
          'Google customer reviews are temporarily unavailable. Please visit our Google Business Profile directly to read or post reviews.',
      }));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
    const timer = setInterval(fetchReviews, FRONTEND_REFRESH_MS);
    return () => clearInterval(timer);
  }, [fetchReviews]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authStatus = params.get('google_auth');
    if (authStatus) {
      const msg = params.get('message');
      if (authStatus === 'connected') {
        setAuthNotice({
          type: 'success',
          text: 'Google Business Profile connected and latest reviews synced.',
        });
        fetchReviews();
      } else if (authStatus === 'select_location') {
        setAuthNotice({
          type: 'info',
          text: 'Google account connected! Please select your GOLDEN SPEAR business location below.',
        });
      } else if (authStatus === 'error') {
        setAuthNotice({
          type: 'error',
          text: msg || 'Google OAuth authorization could not be completed.',
        });
      }
      setModalOpen(true);
      params.delete('google_auth');
      params.delete('message');
      const nextUrl = `${window.location.pathname}${
        params.toString() ? `?${params.toString()}` : ''
      }${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
  }, [fetchReviews]);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [reviewData.reviews.length, updateScrollButtons]);

  const scrollCarousel = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.85);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const hasReviews = reviewData.reviews.length > 0;
  const formattedRating =
    typeof reviewData.averageRating === 'number'
      ? reviewData.averageRating.toFixed(1)
      : null;

  return (
    <section id="reviews" className="section greviews-section">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="eyebrow">Verified Client Feedback</span>
          <h2 className="section-title">
            What Our <span className="text-gold">Customers Say</span>
          </h2>
          <p className="section-subtitle">
            Authentic customer reviews automatically synchronized from the verified GOLDEN SPEAR
            Google Business Profile.
          </p>
        </div>

        {/* Summary & Google Attribution Banner */}
        <div className="greviews__summary reveal">
          <div className="greviews__brand-block">
            <div className="greviews__google-pill">
              <GoogleGMark />
              <span>Google Reviews</span>
            </div>

            {loading ? (
              <div className="greviews__rating-loading">
                <RefreshCw size={16} className="spin" />
                <span>Syncing verified Google rating...</span>
              </div>
            ) : formattedRating ? (
              <div className="greviews__rating-row">
                <span className="greviews__score">{formattedRating}</span>
                <div className="greviews__rating-meta">
                  <StarRow rating={reviewData.averageRating} size={18} />
                  <span className="greviews__count">
                    Based on <strong>{reviewData.totalReviewCount}</strong> verified Google{' '}
                    {reviewData.totalReviewCount === 1 ? 'review' : 'reviews'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="greviews__rating-pending">
                <span className="greviews__pending-title">Live Google Business Profile Sync</span>
                <span className="greviews__count">
                  Verified rating and review count appear automatically once connected.
                </span>
              </div>
            )}
          </div>

          <div className="greviews__cta-group">
            <a
              href={reviewData.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-silver"
            >
              Read All Reviews on Google
              <ExternalLink size={16} />
            </a>
            <a
              href={reviewData.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <PenLine size={16} />
              Write a Review
            </a>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="greviews__skeleton-grid" aria-busy="true" aria-label="Loading Google reviews">
            {[1, 2, 3].map((slot) => (
              <div key={slot} className="greview-skeleton">
                <div className="greview-skeleton__head">
                  <div className="greview-skeleton__avatar" />
                  <div className="greview-skeleton__lines">
                    <span className="greview-skeleton__bar greview-skeleton__bar--sm" />
                    <span className="greview-skeleton__bar greview-skeleton__bar--xs" />
                  </div>
                </div>
                <span className="greview-skeleton__bar" />
                <span className="greview-skeleton__bar" />
                <span className="greview-skeleton__bar greview-skeleton__bar--md" />
              </div>
            ))}
          </div>
        )}

        {/* Live Horizontal Review Carousel */}
        {!loading && hasReviews && (
          <div className="greviews__carousel-wrap greviews__fade-in">
            <div className="greviews__carousel-controls">
              <span className="greviews__order-note">
                Showing latest reviews first
                {reviewData.lastSyncedAt
                  ? ` · Synced ${formatReviewDate(reviewData.lastSyncedAt)}`
                  : ''}
              </span>
              <div className="greviews__nav-btns">
                <button
                  type="button"
                  className="greviews__nav-btn"
                  onClick={() => scrollCarousel(-1)}
                  disabled={!canScrollPrev}
                  aria-label="Previous reviews"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="greviews__nav-btn"
                  onClick={() => scrollCarousel(1)}
                  disabled={!canScrollNext}
                  aria-label="Next reviews"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              className="greviews__track"
              onScroll={updateScrollButtons}
              tabIndex={0}
              aria-label="Customer reviews carousel"
            >
              {reviewData.reviews.map((review) => (
                <article key={review.reviewId} className="greview-card">
                  <div className="greview-card__top">
                    <div className="greview-card__author">
                      <ReviewerAvatar
                        name={review.reviewerName}
                        photoUrl={review.profilePhotoUrl}
                      />
                      <div>
                        <h3 className="greview-card__name">{review.reviewerName}</h3>
                        <span className="greview-card__date">
                          {formatReviewDate(review.updateTime || review.createTime)}
                        </span>
                      </div>
                    </div>
                    <span className="greview-card__g-badge" title="Verified on Google">
                      <GoogleGMark />
                    </span>
                  </div>

                  <div className="greview-card__rating">
                    <StarRow rating={review.rating} size={15} />
                    <span className="greview-card__rating-num">{review.rating}.0</span>
                  </div>

                  <p className="greview-card__text">
                    {review.comment
                      ? review.comment
                      : `Customer left a ${review.rating}-star rating on Google.`}
                  </p>

                  {review.replyComment && (
                    <div className="greview-card__reply">
                      <span className="greview-card__reply-label">Response from GOLDEN SPEAR</span>
                      <p className="greview-card__reply-text">{review.replyComment}</p>
                    </div>
                  )}

                  <div className="greview-card__footer">
                    <span>Posted on Google</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Friendly Unavailable / Not Connected State (No fabricated reviews) */}
        {!loading && !hasReviews && (
          <div className="greviews__empty greviews__fade-in">
            <div className="greviews__empty-icon">
              <ShieldCheck size={28} />
            </div>
            <h3 className="greviews__empty-title">
              {reviewData.connected
                ? 'No Google Reviews Found Yet'
                : 'Google Business Profile Sync Ready'}
            </h3>
            <p className="greviews__empty-text">
              {reviewData.statusMessage ||
                'Verified customer reviews from Google will automatically populate here once synced.'}
            </p>
            <div className="greviews__empty-actions">
              <a
                href={reviewData.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                <PenLine size={16} />
                Be the First to Review on Google
              </a>
              <button
                type="button"
                className="btn btn-silver"
                onClick={() => setModalOpen(true)}
              >
                <Settings size={16} />
                Owner: Connect Google Profile
              </button>
            </div>
          </div>
        )}

        {/* Attribution & Owner Admin Footer Bar */}
        <div className="greviews__meta-bar">
          <span className="greviews__attribution">
            Reviews powered by official Google Business Profile API · Authentic customer feedback
            only
          </span>
          <button
            type="button"
            className="greviews__owner-link"
            onClick={() => setModalOpen(true)}
          >
            <Settings size={14} />
            <span>Owner: Google Profile Sync</span>
          </button>
        </div>
      </div>

      <GoogleConnectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSynced={fetchReviews}
        authNotice={authNotice}
      />
    </section>
  );
}
