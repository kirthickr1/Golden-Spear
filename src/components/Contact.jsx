import React, { useEffect, useState } from 'react';
import {
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  companyName: '',
  phone: '',
  email: '',
  service: '',
  quantity: '',
  message: '',
  website: '', // honeypot anti-spam field
};

export function Contact({ preselectedService, prefilledNote }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: '' }));
      setSubmittedData(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledNote) {
      setFormData((prev) => ({
        ...prev,
        service: prev.service || 'Precision Component Manufacturing',
        message: `Interested in a quotation for: ${prefilledNote}. Please share lead time and pricing details.`,
      }));
      setSubmittedData(null);
    }
  }, [prefilledNote]);

  const buildWhatsAppUrl = (customText) => {
    const text = encodeURIComponent(customText || CONTACT_INFO.whatsappPrefill);
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${text}`;
  };

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const cleanPhone = values.phone.replace(/[\s\-()+]/g, '');
    if (!cleanPhone || !/^\d{7,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 7 to 15 digit mobile number.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }
    if (!values.service) {
      nextErrors.service = 'Please select the machining service required.';
    }
    if (!values.quantity.trim()) {
      nextErrors.quantity = 'Please specify the required quantity or batch size.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a project description (min 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildEmailDetails = (values, refId, submittedAt) => {
    const subject = 'New Business Enquiry - GOLDEN SPEAR';
    const body = [
      `Reference ID: ${refId}`,
      `Customer Name: ${values.name.trim()}`,
      `Company Name: ${values.companyName.trim() || 'Not provided'}`,
      `Mobile Number: ${values.phone.trim()}`,
      `Customer Email: ${values.email.trim()}`,
      `Required Service: ${values.service}`,
      `Quantity: ${values.quantity.trim()}`,
      `Project Description: ${values.message.trim()}`,
      `Date and Time of Submission: ${submittedAt}`,
    ].join('\n');

    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      CONTACT_INFO.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    return { subject, body, mailtoUrl, gmailUrl };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Ignore automated honeypot spam silently
    if (formData.website.trim().length > 0) {
      return;
    }

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const now = new Date();
    const refId = `GS-${now.getTime().toString().slice(-6)}`;
    const submittedAt = `${now.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium',
      hour12: true,
    })} IST`;

    const emailPayload = buildEmailDetails(formData, refId, submittedAt);

    // Trigger user's mail client to send directly to gsgoldenspear@gmail.com
    const link = document.createElement('a');
    link.href = emailPayload.mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSubmittedData({
      ...formData,
      refId,
      submittedAt,
      ...emailPayload,
    });
    setCopied(false);
    setErrors({});
    setFormData(INITIAL_FORM);
  };

  const handleCopyEnquiry = async () => {
    if (!submittedData?.body) return;
    try {
      await navigator.clipboard.writeText(submittedData.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section machined-grid-bg">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="eyebrow">Request a Precision Quote</span>
          <h2 className="section-title">
            Contact <span className="text-gold">GOLDEN SPEAR</span>
          </h2>
          <p className="section-subtitle">
            Share your engineering drawings, tolerances, or production volume requirements. Our
            technical team responds promptly with actionable timelines and pricing.
          </p>
        </div>

        <div className="contact__grid">
          {/* Left Column: Direct Details, Prominent WhatsApp & Google Map */}
          <div className="contact__info-col reveal">
            <div className="contact-card">
              <div className="contact-card__person">
                <div className="contact-card__avatar">
                  <UserCheck size={22} />
                </div>
                <div>
                  <span className="contact-card__eyebrow">Primary Contact Person</span>
                  <h3 className="contact-card__name">{CONTACT_INFO.contactPerson}</h3>
                  <p className="contact-card__role">{CONTACT_INFO.contactRole}</p>
                </div>
              </div>

              <div className="contact-card__list">
                <a href={CONTACT_INFO.phoneHref} className="contact-item">
                  <span className="contact-item__icon">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact-item__label">Direct Phone</span>
                    <span className="contact-item__value">{CONTACT_INFO.phoneDisplay}</span>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item__icon contact-item__icon--wa">
                    <MessageCircle size={18} />
                  </span>
                  <div>
                    <span className="contact-item__label">WhatsApp Business</span>
                    <span className="contact-item__value">{CONTACT_INFO.whatsappDisplay}</span>
                  </div>
                </a>

                <a href={CONTACT_INFO.emailHref} className="contact-item">
                  <span className="contact-item__icon">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact-item__label">Official Email</span>
                    <span className="contact-item__value">{CONTACT_INFO.email}</span>
                  </div>
                </a>

                <div className="contact-item contact-item--static">
                  <span className="contact-item__icon">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact-item__label">Manufacturing Facility Address</span>
                    <span className="contact-item__value">
                      {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
                    </span>
                  </div>
                </div>

                <div className="contact-item contact-item--static">
                  <span className="contact-item__icon">
                    <Clock size={18} />
                  </span>
                  <div>
                    <span className="contact-item__label">Working Hours</span>
                    <span className="contact-item__value">{CONTACT_INFO.workingHours}</span>
                  </div>
                </div>
              </div>

              <div className="contact-card__whatsapp-box">
                <div>
                  <h4 className="contact-card__wa-title">Instant Engineering Enquiry</h4>
                  <p className="contact-card__wa-sub">
                    Chat directly with our CNC engineering desk on WhatsApp for fast RFQ turnaround.
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp contact-card__wa-btn"
                >
                  <MessageCircle size={19} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="contact-map">
              <div className="contact-map__header">
                <span className="contact-map__title">
                  <MapPin size={15} />
                  Facility Location — Google Maps
                </span>
                <a
                  href={CONTACT_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-map__link"
                >
                  Open Maps <ExternalLink size={13} />
                </a>
              </div>
              <iframe
                title="GOLDEN SPEAR CNC Facility Location"
                src={CONTACT_INFO.mapsEmbedUrl}
                className="contact-map__iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="contact__form-col reveal">
            <div className="contact-form-card">
              <div className="contact-form-card__head">
                <span className="contact-form-card__tag">RFQ / JOB WORK ENQUIRY</span>
                <h3 className="contact-form-card__title">Send Your Machining Requirement</h3>
                <p className="contact-form-card__sub">
                  All fields marked with * are required for an accurate engineering response.
                </p>
              </div>

              {submittedData ? (
                <div className="contact-success" role="status" aria-live="polite">
                  <div className="contact-success__icon">
                    <CheckCircle2 size={32} />
                  </div>
                  <span className="contact-success__ref">ENQUIRY REF: {submittedData.refId}</span>
                  <h4 className="contact-success__title">
                    Thank you for contacting GOLDEN SPEAR. We will contact you shortly.
                  </h4>
                  <p className="contact-success__text">
                    Your enquiry for <strong>{submittedData.service}</strong> (
                    {submittedData.quantity}) is addressed to{' '}
                    <strong>{CONTACT_INFO.email}</strong>. Use Gmail or your mail app below to send
                    it immediately if it did not open automatically.
                  </p>

                  <div className="contact-success__actions">
                    <a
                      href={submittedData.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-gold"
                    >
                      <Mail size={17} />
                      Send via Gmail
                    </a>
                    <a href={submittedData.mailtoUrl} className="btn btn-silver">
                      <ExternalLink size={17} />
                      Open Mail App
                    </a>
                    <button
                      type="button"
                      className="btn btn-silver"
                      onClick={handleCopyEnquiry}
                    >
                      {copied ? <Check size={17} /> : <Copy size={17} />}
                      {copied ? 'Copied!' : 'Copy Details'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-silver"
                      onClick={() => setSubmittedData(null)}
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  {/* Offscreen honeypot trap for spam bots */}
                  <div className="form-honeypot" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="name" className="form-label">
                        Customer Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="e.g. Rajesh Kulkarni"
                        value={formData.name}
                        onChange={handleChange}
                        className={`form-input ${errors.name ? 'has-error' : ''}`}
                        aria-invalid={Boolean(errors.name)}
                        required
                      />
                      {errors.name && (
                        <span className="form-error">
                          <AlertCircle size={13} /> {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="companyName" className="form-label">
                        Company Name
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        placeholder="e.g. Apex Precision Industries"
                        value={formData.companyName}
                        onChange={handleChange}
                        className={`form-input ${errors.companyName ? 'has-error' : ''}`}
                        aria-invalid={Boolean(errors.companyName)}
                      />
                      {errors.companyName && (
                        <span className="form-error">
                          <AlertCircle size={13} /> {errors.companyName}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="phone" className="form-label">
                        Mobile Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="e.g. +91 98948 91588"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`form-input ${errors.phone ? 'has-error' : ''}`}
                        aria-invalid={Boolean(errors.phone)}
                        required
                      />
                      {errors.phone && (
                        <span className="form-error">
                          <AlertCircle size={13} /> {errors.phone}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email" className="form-label">
                        Customer Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="e.g. procurement@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`form-input ${errors.email ? 'has-error' : ''}`}
                        aria-invalid={Boolean(errors.email)}
                        required
                      />
                      {errors.email && (
                        <span className="form-error">
                          <AlertCircle size={13} /> {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="service" className="form-label">
                        Required Service *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`form-input form-select ${errors.service ? 'has-error' : ''}`}
                        aria-invalid={Boolean(errors.service)}
                        required
                      >
                        <option value="">Select a machining service...</option>
                        {SERVICES.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                        <option value="General Engineering Enquiry">
                          General Engineering Enquiry
                        </option>
                      </select>
                      {errors.service && (
                        <span className="form-error">
                          <AlertCircle size={13} /> {errors.service}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="quantity" className="form-label">
                        Quantity *
                      </label>
                      <input
                        id="quantity"
                        name="quantity"
                        type="text"
                        placeholder="e.g. 250 pcs / 5 prototypes"
                        value={formData.quantity}
                        onChange={handleChange}
                        className={`form-input ${errors.quantity ? 'has-error' : ''}`}
                        aria-invalid={Boolean(errors.quantity)}
                        required
                      />
                      {errors.quantity && (
                        <span className="form-error">
                          <AlertCircle size={13} /> {errors.quantity}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="message" className="form-label">
                      Project Description *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Specify material grade, approximate dimensions, tolerances, or target delivery schedule..."
                      value={formData.message}
                      onChange={handleChange}
                      className={`form-input form-textarea ${errors.message ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.message)}
                      required
                    />
                    {errors.message && (
                      <span className="form-error">
                        <AlertCircle size={13} /> {errors.message}
                      </span>
                    )}
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-gold form-submit">
                      <Send size={17} />
                      Send Enquiry to {CONTACT_INFO.email}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
