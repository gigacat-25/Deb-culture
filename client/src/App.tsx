import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Impact } from './pages/Impact';
import { Process } from './pages/Process';
import { Contact } from './pages/Contact';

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
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  return (
    <div className="app-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingTop: '100px' }}>
      <Navbar onOpenConsultation={() => setIsInquiryOpen(true)} />
      
      <div style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home onOpenConsultation={() => setIsInquiryOpen(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="*" element={<Home onOpenConsultation={() => setIsInquiryOpen(true)} />} />
        </Routes>
      </div>

      <Footer />
      <InquiryModal isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollRevealManager />
      <AppContent />
    </Router>
  );
}

export default App;
