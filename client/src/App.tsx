import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ClerkProvider } from '@clerk/clerk-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Impact } from './pages/Impact';
import { Process } from './pages/Process';
import { Contact } from './pages/Contact';
import { Login } from './pages/admin/Login';
import { Dashboard } from './pages/admin/Dashboard';

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || '';

function ClerkWrapper({ children }: { children: React.ReactNode }) {
  if (CLERK_PUBLISHABLE_KEY) {
    return (
      <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
        {children}
      </ClerkProvider>
    );
  }
  return <>{children}</>;
}

// Scroll reveal animations manager hook
function ScrollRevealManager() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);

    const revealElements = document.querySelectorAll('.reveal');
    const revealObserverOptions = {
      threshold: 0.12,
      rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, revealObserverOptions);

    // Give components a millisecond to render before observing
    const timer = setTimeout(() => {
      revealElements.forEach((element) => {
        element.classList.remove('revealed');
        revealObserver.observe(element);
      });
    }, 50);

    return () => {
      clearTimeout(timer);
      revealObserver.disconnect();
    };
  }, [location.pathname]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  return (
    <div className="app-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingTop: isAdminRoute ? '0px' : '100px' }}>
      {!isAdminRoute && <Navbar onOpenConsultation={() => setIsInquiryOpen(true)} />}
      
      <div style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home onOpenConsultation={() => setIsInquiryOpen(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Login />} />
          
          <Route path="*" element={<Home onOpenConsultation={() => setIsInquiryOpen(true)} />} />
        </Routes>
      </div>

      {!isAdminRoute && <Footer />}
      <InquiryModal isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <ClerkWrapper>
      <Router>
        <ScrollRevealManager />
        <AppContent />
      </Router>
    </ClerkWrapper>
  );
}

export default App;
