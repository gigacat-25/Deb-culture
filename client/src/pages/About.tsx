import React from 'react';
import { Link } from 'react-router-dom';
import { useFetchContent } from '../hooks/useFetchContent';

interface BrandStory {
  title: string;
  subtitle: string;
  content: string;
  quote_text: string;
  metadata?: {
    paragraph2?: string;
  };
}

interface ValuePillar {
  title: string;
  content: string;
  metadata?: {
    icon?: string;
  };
}

interface Milestone {
  title: string;
  content: string;
  metadata?: {
    year?: string;
  };
}

interface AboutQuote {
  quote_text: string;
  quote_attribution: string;
}

interface AboutContent {
  brandStory: BrandStory;
  values: ValuePillar[];
  quote: AboutQuote;
  milestones: Milestone[];
}

const defaultAboutContent: AboutContent = {
  brandStory: {
    title: 'The Strategic Partner for Global Prestige',
    subtitle: 'The Partner for Prestige',
    content: 'At Deb Culture & Co., we don\'t just market; we curate legacies. Our approach merges historical gravitas with modern digital precision, ensuring your brand isn\'t just seen, but felt globally.',
    quote_text: 'We architect influence. Our bespoke marketing strategies transcend borders, establishing profound connections between visionary brands and discerning audiences.',
    metadata: {
      paragraph2: 'By working at the intersection of prestige positioning and strategic marketing, we help brands preserve their traditional assets while successfully capturing new market share.'
    }
  },
  values: [
    { title: 'Cultural Intelligence', content: 'We decode the unspoken language of global prestige markets, ensuring your brand resonates across borders while respecting regional sensibilities.', metadata: { icon: 'psychology' } },
    { title: 'Strategic Precision', content: 'Every campaign is engineered with military-grade rigor. We merge meticulous research, intelligence gathering, and flawless execution.', metadata: { icon: 'precision_manufacturing' } },
    { title: 'Legacy Architecture', content: 'We don\'t chase short-lived campaigns or viral spikes. We build enduring digital and market institutions that withstand market volatility.', metadata: { icon: 'architecture' } }
  ],
  quote: {
    quote_text: 'We don\'t chase trends. We set the standard for what prestige looks like in the modern era.',
    quote_attribution: '— Founding Partner, Deb Culture & Co.'
  },
  milestones: [
    { title: 'Founded in London', content: 'Deb Culture & Co. opened its doors in London with a select group of luxury brand consultants, serving exclusive British heritage labels.', metadata: { year: '2018' } },
    { title: 'First Fortune 500 Client', content: 'Partnered with a historic luxury automaker to redesign their digital narrative, resulting in a record-setting product launch.', metadata: { year: '2019' } },
    { title: 'Expanded to 15 Global Markets', content: 'Established regional expertise hubs in Milan, Paris, and Singapore to handle localized cross-border luxury communications.', metadata: { year: '2020' } },
    { title: '$1B+ Managed Portfolio', content: 'Crossed the threshold of one billion dollars in cumulative brand assets under active advisory and strategic campaign management.', metadata: { year: '2022' } },
    { title: 'Active in 40+ Markets', content: 'Expanded reach across private equity, boutique real estate, and fine hospitality networks on five continents.', metadata: { year: '2024' } },
    { title: 'The Benchmark for Luxury Advisory', content: 'Recognized globally as the premier boutique consultancy for high-end brand legacy preservation and digital acceleration.', metadata: { year: '2026' } }
  ]
};

export const About: React.FC = () => {
  const { data } = useFetchContent<AboutContent>('/api/content/about', defaultAboutContent);
  const brandStory = data?.brandStory || defaultAboutContent.brandStory;
  const values = data?.values || defaultAboutContent.values;
  const quote = data?.quote || defaultAboutContent.quote;
  const milestones = data?.milestones || defaultAboutContent.milestones;

  return (
    <main>
      {/* Hero Banner */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-surface-container-lowest)', borderBottom: '1px solid rgba(197,160,89,0.1)' }}>
        <div className="max-width-container" style={{ textAlign: 'center' }}>
          <span className="label-caps reveal" style={{ color: 'var(--color-accent)' }}>Our Heritage</span>
          <h1 className="display-lg reveal delay-100" style={{ margin: '24px 0' }}>Architecting Influence<br />Since Inception</h1>
          <p className="body-lg reveal delay-200" style={{ color: 'var(--color-text-muted)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.8 }}>
            Deb Culture & Co. was founded on a singular belief: that true brand prestige is earned through the deliberate fusion of cultural intelligence and strategic precision.
          </p>
        </div>
      </section>

      {/* Brand Story Section (Asymmetrical Grid) */}
      <section className="section-padding about-section">
        <div className="max-width-container">
          <div className="grid-cols-12 about-grid">
            <div className="text-col reveal">
              <span className="label-caps" style={{ color: 'var(--color-accent)', marginBottom: '16px', display: 'block' }}>
                {brandStory.subtitle}
              </span>
              <h2 className="headline-lg about-title">{brandStory.title}</h2>
              <blockquote className="about-quote">
                <span className="quote-icon">“</span>
                <p className="quote-text">
                  {brandStory.quote_text}
                </p>
              </blockquote>
              <p className="body-md about-desc" style={{ marginBottom: '24px' }}>
                {brandStory.content}
              </p>
              {brandStory.metadata?.paragraph2 && (
                <p className="body-md about-desc">
                  {brandStory.metadata.paragraph2}
                </p>
              )}
            </div>

            <div className="image-col reveal delay-200">
              <div className="corner-accent image-reveal">
                <img
                  alt="Macro close-up of dark emerald green marble with thick veins of gold"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJzW32KvlMfNsKJmGabTWHM1JhEusiPBAIDEin_DZcvdXJxTN-f5oZPdPZEoETjDd-nSJlZgq-UWLswaSrAenOEtTx32vfa-4MrqkvdgDGpda5NJy21kz0RefWK8_lIb-zFvM2sK70qfYjyRxp9cHpFd3HjCqFaAe47zfCD1wxu5hxCrsWHe7XJKbwvFZKUSV7WF_VojTq8-IUdmPEYOAnYlstwqAnrJ4DO9JrBdNx0j1fa007wGnjjZUtmln4K3-F"
                />
              </div>
              <div className="about-border-decor"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="editorial-line" style={{ opacity: 0.15 }}></div>

      {/* Mission & Values Section */}
      <section className="section-padding bg-surface-container-lowest" style={{ backgroundColor: 'var(--color-surface-container-lowest)' }}>
        <div className="max-width-container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }} className="reveal">
            <span className="label-caps" style={{ color: 'var(--color-accent)' }}>Core Pillars</span>
            <h2 className="headline-lg" style={{ marginTop: '16px' }}>Our Defining Values</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }} className="reveal delay-100">
            {values.map((val, idx) => (
              <div key={idx} style={{ padding: '32px', border: '1px solid rgba(197,160,89,0.1)', backgroundColor: 'var(--color-bg)', position: 'relative' }}>
                <div style={{ color: 'var(--color-accent)', fontSize: '36px', marginBottom: '24px' }} className="material-symbols-outlined">
                  {val.metadata?.icon || 'star'}
                </div>
                <h3 className="headline-md" style={{ marginBottom: '16px', fontSize: '24px' }}>{val.title}</h3>
                <p className="body-md" style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
                  {val.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="editorial-line" style={{ opacity: 0.15 }}></div>

      {/* Leadership Statement Section */}
      <section className="section-padding reveal">
        <div className="max-width-container">
          <blockquote style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
            <span className="quote-icon" style={{ position: 'static', display: 'block', fontSize: '80px', color: 'var(--color-accent)', lineHeight: 1, marginBottom: '16px' }}>&ldquo;</span>
            <p className="quote-text" style={{ fontSize: '28px', lineHeight: 1.6, fontStyle: 'italic', fontFamily: 'var(--font-headline)' }}>
              "{quote.quote_text}"
            </p>
            <cite style={{ display: 'block', marginTop: '32px', color: 'var(--color-accent)', fontStyle: 'normal' }} className="label-caps">
              {quote.quote_attribution}
            </cite>
          </blockquote>
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="editorial-line" style={{ opacity: 0.15 }}></div>

      {/* Timeline/Milestones Section */}
      <section className="section-padding bg-surface-container-lowest" style={{ backgroundColor: 'var(--color-surface-container-lowest)' }}>
        <div className="max-width-container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }} className="reveal">
            <span className="label-caps" style={{ color: 'var(--color-accent)' }}>Our Journey</span>
            <h2 className="headline-lg" style={{ marginTop: '16px' }}>Milestones of Influence</h2>
          </div>

          <div className="timeline-flow" style={{ maxWidth: '800px', margin: '0 auto' }}>
            {milestones.map((m, idx) => (
              <div key={idx} className="timeline-step reveal">
                <span className="label-caps step-phase">{m.metadata?.year}</span>
                <h3 className="headline-md step-title">{m.title}</h3>
                <p className="body-lg step-desc">
                  {m.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding cta-section">
        <div className="max-width-container cta-container" style={{ textAlign: 'center' }}>
          <div className="editorial-line" style={{ marginBottom: '64px', opacity: 0.3 }}></div>
          <span className="label-caps" style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '16px' }}>Begin Your Legacy</span>
          <h2 className="headline-lg cta-title reveal" style={{ marginBottom: '24px' }}>Let's Architect Your Brand's Stature.</h2>
          <p className="body-lg cta-desc reveal delay-100" style={{ color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto 40px' }}>
            Secure your place among the world's most influential legacies. Start a private consultation with our partners today.
          </p>
          <Link to="/contact" className="btn btn-primary label-caps reveal delay-200">Start the Conversation</Link>
          <div className="editorial-line" style={{ marginTop: '64px', opacity: 0.3 }}></div>
        </div>
      </section>
    </main>
  );
};
