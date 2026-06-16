import React, { useState, useEffect } from 'react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  // Reset form on open/close
  useEffect(() => {
    if (isOpen) {
      setName('');
      setEmail('');
      setMessage('');
      setIsSubmitting(false);
      setIsSuccess(false);
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!email.trim() || !emailPattern.test(email.trim())) {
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
    // Simulate API transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Auto close after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        {isSuccess ? (
          <>
            <button className="modal-close" onClick={onClose}>&times;</button>
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '80px', color: 'var(--color-accent)', marginBottom: '24px' }}>
                workspace_premium
              </span>
              <h2 className="headline-md" style={{ marginBottom: '16px' }}>Inquiry Registered</h2>
              <p className="body-lg" style={{ color: 'var(--color-text-muted)', maxWidth: '440px', margin: '0 auto', lineHeight: 1.8 }}>
                Thank you, {name.split(' ')[0]}. Your transmission was successfully encrypted and received. An Executive Partner will contact you via <strong>{email}</strong> within 24 hours.
              </p>
            </div>
          </>
        ) : (
          <>
            <button className="modal-close" onClick={onClose}>&times;</button>
            <h2 className="headline-md modal-title">Start the Conversation</h2>
            <p className="body-md modal-desc">Provide your credentials below. An executive partner will reach out within 24 hours.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="label-caps form-label" htmlFor="input-name">Name</label>
                <input
                  type="text"
                  id="input-name"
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
                <label className="label-caps form-label" htmlFor="input-email">Corporate Email</label>
                <input
                  type="email"
                  id="input-email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="mercer@globalbrand.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  disabled={isSubmitting}
                />
                {errors.email && <span className="form-error-msg">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label className="label-caps form-label" htmlFor="input-message">Inquiry Details</label>
                <textarea
                  id="input-message"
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
          </>
        )}
      </div>
    </div>
  );
};
