import React from 'react';
import { Link } from 'react-router-dom';
import { useFetchContent } from '../hooks/useFetchContent';

interface ServiceItem {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  bullet_points: string[];
}

interface ServicesContent {
  services: ServiceItem[];
}

const defaultServicesContent: ServicesContent = {
  services: [
    {
      icon: 'strategy',
      title: 'Strategic Marketing',
      subtitle: 'Market Intelligence & Positioning',
      description: 'Deep-market intelligence and positioning for brands that demand authority. We analyze competitive landscapes, luxury consumer psychographics, and target demographics to engineer a bespoke position of global influence.',
      bullet_points: ['Competitive Landscape Mapping', 'Audience Psychographic Profiling', 'Brand Positioning Architecture']
    },
    {
      icon: 'language',
      title: 'Digital Excellence',
      subtitle: 'High-Fidelity Digital Experiences',
      description: 'High-fidelity digital experiences that mirror physical prestige and detail. From bespoke web architecture to digital brand guardianship, we ensure your digital presence communicates the same prestige as your physical brand experience.',
      bullet_points: ['Luxury Web Architecture', 'Digital Brand Guardianship', 'Omnichannel Cohesion']
    },
    {
      icon: 'handshake',
      title: 'Strategic Partnerships',
      subtitle: 'Exclusive Alliance Curation',
      description: 'Curating exclusive alliances between world-class visionaries and brands. We identify, vet, and broker relationships with aligned luxury houses, tastemakers, and institutions that elevate brand perception.',
      bullet_points: ['Cross-Industry Alliance Building', 'Talent & Brand Alignment', 'Co-Branding Architecture']
    },
    {
      icon: 'public',
      title: 'Global Amplification',
      subtitle: 'Cross-Border Cultural Translation',
      description: 'Seamless cross-border amplification and cultural translation strategies. We deploy campaigns that resonate globally while respecting regional sensibilities — not just language translation, but cultural meaning transfer.',
      bullet_points: ['Cultural Translation Strategy', 'Regional Market Adaptation', 'Global PR Network Activation']
    }
  ]
};

export const Services: React.FC = () => {
  const { data } = useFetchContent<ServicesContent>('/api/content/services', defaultServicesContent);
  const services = data?.services || defaultServicesContent.services;

  return (
    <main>
      {/* Hero Header Banner */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-surface-container-lowest)', borderBottom: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container" style={{ textAlign: 'center' }}>
          <span className="label-caps reveal" style={{ color: 'var(--color-accent)' }}>Our Craft</span>
          <h1 className="display-lg reveal delay-100" style={{ margin: '24px 0' }}>Bespoke Services</h1>
          <p className="body-lg reveal delay-200" style={{ color: 'var(--color-text-muted)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.8 }}>
            Custom-tailored solutions designed to navigate the complexities of global luxury markets and high-influence demographics.
          </p>
        </div>
      </section>

      {/* Services List / Detail Cards */}
      <section className="section-padding">
        <div className="max-width-container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {services.map((service, idx) => (
              <div
                key={idx}
                className="reveal"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '40px',
                  padding: '48px',
                  border: '1px solid rgba(197,160,89,0.1)',
                  backgroundColor: 'var(--color-surface-container)'
                }}
              >
                <div>
                  <div style={{ color: 'var(--color-accent)', fontSize: '48px', marginBottom: '24px' }} className="material-symbols-outlined">
                    {service.icon}
                  </div>
                  <span className="label-caps" style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '8px' }}>
                    {service.subtitle}
                  </span>
                  <h2 className="headline-md" style={{ marginBottom: '16px' }}>{service.title}</h2>
                  <p className="body-md" style={{ color: 'var(--color-text-muted)', marginBottom: '24px', lineHeight: 1.8 }}>
                    {service.description}
                  </p>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3 className="label-caps" style={{ color: 'var(--color-text)', marginBottom: '20px', borderBottom: '1px solid rgba(197, 160, 89, 0.1)', paddingBottom: '12px' }}>
                    Strategic Scope
                  </h3>
                  <ul style={{ listStyleType: 'none' }}>
                    {service.bullet_points.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="body-md"
                        style={{
                          color: 'var(--color-text-muted)',
                          marginBottom: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px'
                        }}
                      >
                        <span className="material-symbols-outlined" style={{ color: 'var(--color-accent)', fontSize: '18px' }}>
                          done
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding cta-section">
        <div className="max-width-container cta-container" style={{ textAlign: 'center' }}>
          <div className="editorial-line" style={{ marginBottom: '64px', opacity: 0.3 }}></div>
          <span className="label-caps" style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '16px' }}>Positioning</span>
          <h2 className="headline-lg cta-title reveal" style={{ marginBottom: '24px' }}>Ready to Scale Your Brand Authority?</h2>
          <p className="body-lg cta-desc reveal delay-100" style={{ color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto 40px' }}>
            We work exclusively with select luxury and high-influence brands to construct enduring global stature.
          </p>
          <Link to="/contact" className="btn btn-primary label-caps reveal delay-200">Start the Conversation</Link>
          <div className="editorial-line" style={{ marginTop: '64px', opacity: 0.3 }}></div>
        </div>
      </section>
    </main>
  );
};
