import React, { useState } from 'react';
import { useFetchContent } from '../hooks/useFetchContent';

interface ContactInfoItem {
  info_type: string;
  label: string;
  value: string;
}

interface ContactContent {
  offices: ContactInfoItem[];
  email: ContactInfoItem;
  responseTime: ContactInfoItem;
  faq: ContactInfoItem[];
}

const defaultContactContent: ContactContent = {
  offices: [
    { info_type: 'office', label: 'Global Headquarters', value: 'London, United Kingdom' },
    { info_type: 'office', label: 'European Office', value: 'Milan, Italy' },
    { info_type: 'office', label: 'North American Office', value: 'New York, United States' },
    { info_type: 'office', label: 'Middle East Office', value: 'Dubai, United Arab Emirates' },
    { info_type: 'office', label: 'Asia-Pacific Office', value: 'Singapore' }
  ],
  email: { info_type: 'email', label: 'Inquiries', value: 'inquiries@debculture.co' },
  responseTime: { info_type: 'response_time', label: 'Response Time', value: 'Executive partners respond within 24 hours for qualified inquiries.' },
  faq: [
    { info_type: 'faq', label: 'What happens after I submit an inquiry?', value: 'Your inquiry is reviewed by an Executive Partner within 24 hours. If there is a mutual fit, we will schedule a confidential discovery call to discuss your brand objectives in detail.' },
    { info_type: 'faq', label: 'Is there a cost for the initial consultation?', value: 'The initial discovery call is complimentary for qualified luxury and prestige brands. We believe in demonstrating our value before discussing commercial terms.' },
    { info_type: 'faq', label: 'What information should I prepare?', value: 'A brief overview of your brand heritage, current market challenges, and scale objectives is helpful. We will guide the discovery conversation — no formal presentation is required.' },
    { info_type: 'faq', label: 'How long is a typical engagement?', value: 'Engagements typically span 6–18 months depending on scope and complexity. Phase 1 (Discover) takes 4–6 weeks, with subsequent phases running in iterative refinement cycles.' }
  ]
};

export const Contact: React.FC = () => {
  const { data } = useFetchContent<ContactContent>('/api/content/contact', defaultContactContent);
  const offices = data?.offices || defaultContactContent.offices;
  const email = data?.email || defaultContactContent.email;
  const responseTime = data?.responseTime || defaultContactContent.responseTime;
  const faq = data?.faq || defaultContactContent.faq;

  const [name, setName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!clientEmail.trim() || !emailPattern.test(clientEmail.trim())) {
      newErrors.email = 'Please provide a valid corporate email address.';
    }
    if (!message.trim()) {
      newErrors.message = 'Please describe your brand and scale objectives.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <main>
      {/* Hero Header Banner */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-surface-container-lowest)', borderBottom: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container" style={{ textAlign: 'center' }}>
          <span className="label-caps reveal" style={{ color: 'var(--color-accent)' }}>Get In Touch</span>
          <h1 className="display-lg reveal delay-100" style={{ margin: '24px 0' }}>Start the Conversation</h1>
          <p className="body-lg reveal delay-200" style={{ color: 'var(--color-text-muted)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.8 }}>
            Secure your place among the world's most influential legacies. Contact our executive partners.
          </p>
        </div>
      </section>

      {/* Grid of details, form, and FAQ */}
      <section className="section-padding">
        <div className="max-width-container grid-cols-12" style={{ gap: '64px' }}>
          
          {/* Details & Offices Column */}
          <div style={{ gridColumn: 'span 5' }} className="reveal">
            <h2 className="headline-md" style={{ marginBottom: '32px' }}>Global Presence</h2>
            
            <div style={{ marginBottom: '40px' }}>
              <span className="label-caps" style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '8px' }}>
                Direct Transmission
              </span>
              <a href={`mailto:${email.value}`} className="body-lg" style={{ color: 'var(--color-text)', textDecoration: 'none', fontWeight: 600 }}>
                {email.value}
              </a>
              <p className="body-md" style={{ color: 'var(--color-text-muted)', marginTop: '8px' }}>
                {responseTime.value}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <span className="label-caps" style={{ color: 'var(--color-accent)', display: 'block' }}>
                Global Offices
              </span>
              {offices.map((office, idx) => (
                <div key={idx} style={{ paddingLeft: '16px', borderLeft: '1px solid var(--color-accent)' }}>
                  <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>{office.label}</h4>
                  <p className="body-md" style={{ color: 'var(--color-text-muted)' }}>{office.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form & FAQ Column */}
          <div style={{ gridColumn: 'span 7' }} className="reveal delay-100">
            {isSuccess ? (
              <div style={{ textAlign: 'center', padding: '60px 0', border: '1px solid rgba(197, 160, 89, 0.25)', backgroundColor: 'var(--color-surface-container)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '80px', color: 'var(--color-accent)', marginBottom: '24px' }}>
                  workspace_premium
                </span>
                <h2 className="headline-md" style={{ marginBottom: '16px' }}>Inquiry Registered</h2>
                <p className="body-lg" style={{ color: 'var(--color-text-muted)', maxWidth: '440px', margin: '0 auto', lineHeight: 1.8 }}>
                  Thank you, {name.split(' ')[0]}. Your transmission was successfully received. An Executive Partner will contact you via <strong>{clientEmail}</strong> within 24 hours.
                </p>
              </div>
            ) : (
              <div style={{ padding: '48px', border: '1px solid rgba(197, 160, 89, 0.25)', backgroundColor: 'var(--color-surface-container)', marginBottom: '64px' }}>
                <h3 className="headline-md" style={{ marginBottom: '8px' }}>Private Consultation Request</h3>
                <p className="body-md" style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>
                  All inquiries are handled with absolute confidentiality.
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label className="label-caps form-label" htmlFor="contact-name">Name</label>
                    <input
                      type="text"
                      id="contact-name"
                      className={`form-input ${errors.name ? 'error' : ''}`}
                      placeholder="Alexander Mercer"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      disabled={isSubmitting}
                    />
                    {errors.name && <span className="form-error-msg">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label className="label-caps form-label" htmlFor="contact-email">Corporate Email</label>
                    <input
                      type="email"
                      id="contact-email"
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder="mercer@globalbrand.com"
                      value={clientEmail}
                      onChange={(e) => {
                        setClientEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      disabled={isSubmitting}
                    />
                    {errors.email && <span className="form-error-msg">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label className="label-caps form-label" htmlFor="contact-message">Inquiry Details</label>
                    <textarea
                      id="contact-message"
                      className={`form-input ${errors.message ? 'error' : ''}`}
                      placeholder="Describe your brand heritage and scale objectives..."
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      disabled={isSubmitting}
                    />
                    {errors.message && <span className="form-error-msg">{errors.message}</span>}
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary label-caps form-submit"
                    disabled={isSubmitting}
                    style={isSubmitting ? { opacity: 0.7 } : undefined}
                  >
                    {isSubmitting ? 'Transmitting...' : 'Request Consultation'}
                  </button>
                </form>
              </div>
            )}

            {/* FAQ Sub-section */}
            <div className="reveal">
              <h3 className="headline-md" style={{ marginBottom: '32px' }}>Frequently Asked Questions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {faq.map((item, idx) => (
                  <div key={idx} style={{ borderBottom: '1px solid rgba(197, 160, 89, 0.1)', paddingBottom: '24px' }}>
                    <h4 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '12px' }}>{item.label}</h4>
                    <p className="body-md" style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
};
