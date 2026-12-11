import React, { useEffect, useState } from 'react';
import {
  X,
  ShieldCheck,
  RefreshCw,
  LogOut,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  KeyRound,
} from 'lucide-react';
import './GoogleConnectModal.css';

export function GoogleConnectModal({ isOpen, onClose, onSynced, authNotice }) {
  const [status, setStatus] = useState(null);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [feedback, setFeedback] = useState(authNotice || null);

  const loadStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/status');
      const data = await res.json();
      setStatus(data);

      if (data.connected) {
        const locRes = await fetch('/api/auth/locations');
        if (locRes.ok) {
          const locData = await locRes.json();
          setLocations(locData.locations || []);
        }
      } else {
        setLocations([]);
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Backend review server is not reachable. Start the backend server (`npm run server`) to manage Google Business Profile connection.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authNotice) setFeedback(authNotice);
  }, [authNotice]);

  useEffect(() => {
    if (isOpen) {
      loadStatus();
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectLocation = async (loc) => {
    setActionBusy(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/auth/select-location', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loc),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to select location.');
      setFeedback({
        type: 'success',
        text: `Connected "${loc.title}" and synced ${data.totalReviewCount} Google reviews.`,
      });
      await loadStatus();
      if (onSynced) onSynced();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleManualSync = async () => {
    setActionBusy(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/reviews/sync', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sync failed.');
      setFeedback({
        type: 'success',
        text: `Synced ${data.reviewCountFetched} latest reviews from Google Business Profile.`,
      });
      await loadStatus();
      if (onSynced) onSynced();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleDisconnect = async () => {
    setActionBusy(true);
    setFeedback(null);
    try {
      await fetch('/api/auth/disconnect', { method: 'POST' });
      setFeedback({ type: 'info', text: 'Google Business Profile disconnected.' });
      await loadStatus();
      if (onSynced) onSynced();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  return (
    <div
      className="gbp-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gbp-modal-title"
      onClick={onClose}
    >
      <div className="gbp-modal__panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="gbp-modal__close"
          onClick={onClose}
          aria-label="Close Google Business Profile settings"
        >
          <X size={19} />
        </button>

        <div className="gbp-modal__header">
          <span className="gbp-modal__eyebrow">
            <ShieldCheck size={14} />
            OWNER ADMIN // GOOGLE OAUTH 2.0
          </span>
          <h3 id="gbp-modal-title" className="gbp-modal__title">
            Google Business Profile Integration
          </h3>
          <p className="gbp-modal__sub">
            Connect your verified GOLDEN SPEAR Google Business Profile via secure OAuth 2.0.
            Credentials and tokens remain strictly on the backend server.
          </p>
        </div>

        {feedback && (
          <div className={`gbp-alert gbp-alert--${feedback.type}`} role="status">
            {feedback.type === 'error' ? <AlertTriangle size={17} /> : <CheckCircle2 size={17} />}
            <span>{feedback.text}</span>
          </div>
        )}

        {loading ? (
          <div className="gbp-loading">Checking backend connection status...</div>
        ) : status ? (
          <div className="gbp-modal__body">
            <div className="gbp-status-grid">
              <div className="gbp-status-item">
                <span className="gbp-status-label">OAuth Credentials (.env)</span>
                <span className={`gbp-status-val ${status.configured ? 'is-ok' : 'is-warn'}`}>
                  {status.configured ? 'Configured' : 'Missing Environment Variables'}
                </span>
              </div>
              <div className="gbp-status-item">
                <span className="gbp-status-label">Profile Connection</span>
                <span className={`gbp-status-val ${status.connected ? 'is-ok' : ''}`}>
                  {status.connected ? 'Connected via OAuth' : 'Not Connected'}
                </span>
              </div>
              <div className="gbp-status-item">
                <span className="gbp-status-label">Active Location</span>
                <span className="gbp-status-val">
                  {status.locationTitle || status.locationName || 'None selected'}
                </span>
              </div>
              <div className="gbp-status-item">
                <span className="gbp-status-label">Auto-Sync Interval</span>
                <span className="gbp-status-val">
                  Every {status.syncIntervalMinutes || 30} min
                </span>
              </div>
            </div>

            {!status.configured && (
              <div className="gbp-setup-box">
                <div className="gbp-setup-box__head">
                  <KeyRound size={16} />
                  <strong>Required Server Environment Variables</strong>
                </div>
                <p>
                  Add these credentials to <code>.env</code> in the project root (see{' '}
                  <code>.env.example</code>) and restart the backend server:
                </p>
                <ul className="gbp-env-list">
                  {(status.missingEnvVars || []).map((v) => (
                    <li key={v}>
                      <code>{v}</code>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {status.configured && !status.connected && (
              <div className="gbp-actions">
                <a href="/api/auth/google" className="btn btn-gold gbp-connect-btn">
                  Connect Google Business Profile
                  <ExternalLink size={16} />
                </a>
              </div>
            )}

            {status.connected && locations.length > 0 && (
              <div className="gbp-locations">
                <h4 className="gbp-locations__title">Verified Business Locations</h4>
                <div className="gbp-locations__list">
                  {locations.map((loc) => {
                    const isSelected = loc.locationName === status.locationName;
                    return (
                      <div
                        key={loc.locationName}
                        className={`gbp-location-card ${isSelected ? 'is-selected' : ''}`}
                      >
                        <div>
                          <div className="gbp-location-name">
                            <MapPin size={15} />
                            <span>{loc.title}</span>
                          </div>
                          <span className="gbp-location-id">{loc.locationName}</span>
                        </div>
                        <button
                          type="button"
                          disabled={actionBusy || isSelected}
                          className={`btn ${isSelected ? 'btn-silver' : 'btn-gold'} gbp-loc-btn`}
                          onClick={() => handleSelectLocation(loc)}
                        >
                          {isSelected ? 'Active' : 'Select'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {status.connected && (
              <div className="gbp-actions gbp-actions--split">
                <button
                  type="button"
                  disabled={actionBusy}
                  className="btn btn-gold"
                  onClick={handleManualSync}
                >
                  <RefreshCw size={16} className={actionBusy ? 'spin' : ''} />
                  Sync Reviews Now
                </button>
                <button
                  type="button"
                  disabled={actionBusy}
                  className="btn btn-silver"
                  onClick={handleDisconnect}
                >
                  <LogOut size={16} />
                  Disconnect
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
