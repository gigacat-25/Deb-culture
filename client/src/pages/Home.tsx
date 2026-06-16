import React from 'react';
import { Link } from 'react-router-dom';
import { useFetchContent } from '../hooks/useFetchContent';
import { useSEO } from '../hooks/useSEO';

interface HeroData {
  subtitle: string;
  headline: string;
  description: string;
  cta_primary_text: string;
  cta_secondary_text: string;
  background_image: string;
}

interface TeaserData {
  id: number;
  page_key: string;
  label: string;
  headline: string;
  description: string;
  button_text: string;
  button_link: string;
}

interface HomeContent {
  hero: HeroData;
  teasers: TeaserData[];
}

const defaultHomeContent: HomeContent = {
  hero: {
    subtitle: 'Architecting Global Influence',
    headline: 'Global Visibility.\nAmplified Impact.',
    description: 'Helping ambitious brands scale influence, prestige, and market presence through bespoke strategic narratives.',
    cta_primary_text: 'Book a Consultation',
    cta_secondary_text: 'Explore Services',
    background_image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAb79U5DuDSFZ1NjgJ4pKUvDBYxdBpKQ8Bbu462Y174xEUSe6YhIZ73LhBK9-fLw6OcaUvDkiF1S7LVHmwl9dK8VeGPOHDp8ruQy7rb5gHZRd6DCTqzgLHPDfmr7l2FHI5OvdBsMnMhsT5dXTQ7sC-o_W0yozE8veawbWpn_ENpCrS5WVafIda33p14VvplehJY_V7ZpISnad1fEad--5-KDW4xjha-eROV8LpiDC2Addw64UGe3Pd2YVNBByyYRQD1'
  },
  teasers: [
    { id: 1, page_key: 'about', label: 'Our Heritage', headline: 'The Strategic Partner for Global Prestige', description: 'We architect influence. Discover how our heritage shapes global brands.', button_text: 'Explore Our Heritage', button_link: '/about' },
    { id: 2, page_key: 'services', label: 'Our Craft', headline: 'Bespoke Services', description: 'Custom-tailored solutions designed to navigate the complexities of global luxury markets and high-influence demographics.', button_text: 'Explore Services', button_link: '/services' },
    { id: 3, page_key: 'impact', label: 'Our Impact', headline: '40+ Global Markets. $2B+ Managed Assets.', description: 'Explore the measurable results we\'ve delivered for world-class brands.', button_text: 'View Our Impact', button_link: '/impact' },
    { id: 4, page_key: 'process', label: 'Methodology', headline: 'The Architecture of Scale', description: 'A proven four-phase methodology: Discover, Strategize, Amplify, Elevate.', button_text: 'See Our Process', button_link: '/process' },
    { id: 5, page_key: 'contact', label: 'Start the Conversation', headline: 'Ready to Elevate Your Brand?', description: 'Secure your place among the world\'s most influential legacies.', button_text: 'Contact Us', button_link: '/contact' }
  ]
};

interface HomeProps {
  onOpenConsultation: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenConsultation }) => {
  const { data } = useFetchContent<HomeContent>('/api/content/home', defaultHomeContent);
  const hero = data?.hero || defaultHomeContent.hero;
  const teasers = data?.teasers || defaultHomeContent.teasers;

  useSEO(
    'Deb Culture & Co. | Global Visibility & Amplified Impact',
    hero.description
  );

  // Find individual teasers safely
  const getTeaser = (key: string): TeaserData => {
    return teasers.find(t => t.page_key === key) || defaultHomeContent.teasers.find(t => t.page_key === key)!;
  };

  const aboutTeaser = getTeaser('about');
  const servicesTeaser = getTeaser('services');
  const impactTeaser = getTeaser('impact');
  const processTeaser = getTeaser('process');
  const contactTeaser = getTeaser('contact');

  return (
    <main>
      {/* Hero Section */}
      <header className="hero-section" id="hero">
        <div className="hero-bg">
          <img alt="Global Influence" className="hero-img" src={hero.background_image} />
          <div className="hero-overlay"></div>
        </div>
        <div className="max-width-container">
          <div className="hero-content">
            <span className="label-caps hero-subtitle reveal">{hero.subtitle}</span>
            <h1 className="display-lg hero-title reveal delay-100" style={{ whiteSpace: 'pre-line' }}>
              {hero.headline}
            </h1>
            <p className="body-lg hero-desc reveal delay-200">
              {hero.description}
            </p>
            <div className="hero-buttons reveal delay-300">
              <button className="btn btn-primary label-caps" onClick={onOpenConsultation}>
                {hero.cta_primary_text}
              </button>
              <Link to="/services" className="btn btn-secondary label-caps">
                {hero.cta_secondary_text}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Editorial Line Divider */}
      <div className="editorial-line"></div>

      {/* Heritage Teaser Section */}
      <section className="section-padding reveal">
        <div className="max-width-container" style={{ textAlign: 'center' }}>
          <span className="label-caps" style={{ color: 'var(--color-accent)' }}>{aboutTeaser.label}</span>
          <h2 className="headline-lg" style={{ margin: '16px 0 24px' }}>{aboutTeaser.headline}</h2>
          <p className="body-lg" style={{ color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto 32px' }}>
            {aboutTeaser.description}
          </p>
          <Link to="/about" className="btn btn-secondary label-caps">{aboutTeaser.button_text}</Link>
        </div>
      </section>

      {/* Services Section (Teaser Grid) */}
      <section className="section-padding bg-surface-container-lowest" style={{ backgroundColor: 'var(--color-surface-container-lowest)' }}>
        <div className="max-width-container">
          <div className="services-header reveal">
            <div>
              <span className="label-caps" style={{ color: 'var(--color-accent)' }}>{servicesTeaser.label}</span>
              <h2 className="headline-lg" style={{ marginTop: '12px' }}>{servicesTeaser.headline}</h2>
            </div>
            <p className="body-md services-intro">
              {servicesTeaser.description}
            </p>
          </div>

          <div className="services-grid">
            {/* Service Card 1 */}
            <div className="service-card reveal" id="service-card-1">
              <div>
                <span className="material-symbols-outlined service-icon">strategy</span>
                <h3 className="headline-md service-title">Strategic Marketing</h3>
                <p className="body-md service-desc">Deep-market intelligence and positioning for brands that demand authority.</p>
              </div>
              <div className="service-line"></div>
            </div>

            {/* Service Card 2 */}
            <div className="service-card reveal delay-100" id="service-card-2">
              <div>
                <span className="material-symbols-outlined service-icon">language</span>
                <h3 className="headline-md service-title">Digital Excellence</h3>
                <p className="body-md service-desc">High-fidelity digital experiences that mirror physical prestige and detail.</p>
              </div>
              <div className="service-line"></div>
            </div>

            {/* Service Card 3 */}
            <div className="service-card reveal delay-200" id="service-card-3">
              <div>
                <span className="material-symbols-outlined service-icon">handshake</span>
                <h3 className="headline-md service-title">Partnerships</h3>
                <p className="body-md service-desc">Curating exclusive alliances between world-class visionaries and brands.</p>
              </div>
              <div className="service-line"></div>
            </div>

            {/* Service Card 4 */}
            <div className="service-card reveal delay-300" id="service-card-4">
              <div>
                <span className="material-symbols-outlined service-icon">public</span>
                <h3 className="headline-md service-title">Global Reach</h3>
                <p className="body-md service-desc">Seamless cross-border amplification and cultural translation strategies.</p>
              </div>
              <div className="service-line"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Teaser Section */}
      <section className="section-padding reveal" style={{ backgroundColor: 'var(--color-surface-container-lowest)', textAlign: 'center', borderTop: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container">
          <span className="label-caps" style={{ color: 'var(--color-accent)' }}>{impactTeaser.label}</span>
          <h2 className="headline-lg" style={{ margin: '16px 0 24px' }}>{impactTeaser.headline}</h2>
          <p className="body-lg" style={{ color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto 32px' }}>
            {impactTeaser.description}
          </p>
          <Link to="/impact" className="btn btn-secondary label-caps">{impactTeaser.button_text}</Link>
        </div>
      </section>

      {/* Process Teaser Section */}
      <section className="section-padding reveal" style={{ textAlign: 'center', borderTop: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container">
          <span className="label-caps" style={{ color: 'var(--color-accent)' }}>{processTeaser.label}</span>
          <h2 className="headline-lg" style={{ margin: '16px 0 24px' }}>{processTeaser.headline}</h2>
          <p className="body-lg" style={{ color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto 32px' }}>
            {processTeaser.description}
          </p>
          <Link to="/process" className="btn btn-secondary label-caps">{processTeaser.button_text}</Link>
        </div>
      </section>

      {/* Contact Teaser Section */}
      <section className="section-padding reveal" style={{ backgroundColor: 'var(--color-surface-container-lowest)', textAlign: 'center', borderTop: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container">
          <span className="label-caps" style={{ color: 'var(--color-accent)' }}>{contactTeaser.label}</span>
          <h2 className="headline-lg" style={{ margin: '16px 0 24px' }}>{contactTeaser.headline}</h2>
          <p className="body-lg" style={{ color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto 32px' }}>
            {contactTeaser.description}
          </p>
          <Link to="/contact" className="btn btn-primary label-caps">{contactTeaser.button_text}</Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding cta-section">
        <div className="max-width-container cta-container">
          <div className="editorial-line" style={{ marginBottom: '64px', opacity: 0.3 }}></div>
          <h2 className="headline-lg cta-title reveal">Position Your Brand for Global Recognition.</h2>
          <p className="body-lg cta-desc reveal delay-100" style={{ color: 'var(--color-text-muted)' }}>
            We are currently accepting inquiries for late 2026 and 2027. Secure your place among the world's most influential legacies.
          </p>
          <button className="btn btn-primary btn-cta label-caps reveal delay-200" onClick={onOpenConsultation}>
            <span className="btn-overlay"></span>
            <span style={{ position: 'relative', zIndex: 10 }}>Start the Conversation</span>
          </button>
          <div className="editorial-line" style={{ marginTop: '64px', opacity: 0.3 }}></div>
        </div>
      </section>
    </main>
  );
};
