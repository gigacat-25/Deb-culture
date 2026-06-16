import React from 'react';
import { SignIn, useAuth } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';

export const Login: React.FC = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isLoaded && isSignedIn) {
      navigate('/admin/dashboard');
    }
  }, [isLoaded, isSignedIn, navigate]);

  // Check if Clerk key is provided
  const isClerkEnabled = isLoaded && !!import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

  const handleMockLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin/dashboard');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', backgroundColor: 'var(--color-bg)' }}>
      {isClerkEnabled ? (
        <SignIn routing="path" path="/admin/login" fallbackRedirectUrl="/admin/dashboard" />
      ) : (
        <div style={{ padding: '40px', border: '1px solid rgba(197, 160, 89, 0.25)', backgroundColor: 'var(--color-surface-container)', maxWidth: '400px', width: '90%', textAlign: 'center' }}>
          <h2 className="headline-md" style={{ marginBottom: '16px' }}>CMS Administrator Login</h2>
          <p className="body-md" style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>
            Development Mode. Press button below to enter admin dashboard directly (auth bypassed).
          </p>
          <button onClick={handleMockLogin} className="btn btn-primary label-caps" style={{ width: '100%' }}>
            Access Dashboard
          </button>
        </div>
      )}
    </div>
  );
};
