import React from 'react';
import { Link } from 'react-router-dom';
import { useFetchContent } from '../hooks/useFetchContent';

interface PhaseItem {
  phase_number: number;
  title: string;
  description: string;
  bullets: string[];
  deliverable: string;
}

interface Differentiator {
  title: string;
  description: string;
  icon: string;
}

interface ProcessContent {
  phases: PhaseItem[];
  differentiators: Differentiator[];
}

const defaultProcessContent: ProcessContent = {
  phases: [
    {
      phase_number: 1,
      title: 'Discover',
      description: 'A deep immersion into your heritage, values, and untapped market potential. We uncover the soul of the brand to find its unique global voice, analyzing everything from historical narrative through to current market positioning.',
      bullets: [
        'Brand heritage and origin narrative mapping',
        'Untapped market potential and white-space analysis',
        'Audience psychographic and behavioral profiling',
        'Competitive landscape intelligence gathering'
      ],
      deliverable: 'Comprehensive Brand Intelligence Dossier'
    },
    {
      phase_number: 2,
      title: 'Strategize',
      description: 'Architecting a bespoke roadmap. We define the channels, narratives, and partnerships that will facilitate exponential prestige growth, creating a military-grade operational blueprint calibrated to your specific market ambitions.',
      bullets: [
        'Bespoke market entry and expansion roadmap',
        'Narrative architecture and brand voice framework',
        'Channel selection and prioritization matrix',
        'Strategic partnership and alliance blueprint'
      ],
      deliverable: 'Strategic Roadmap & Narrative Architecture'
    },
    {
      phase_number: 3,
      title: 'Amplify',
      description: 'High-fidelity execution. We deploy campaigns that resonate globally, utilizing exclusive networks and digital excellence to secure visibility across every target market and demographic segment simultaneously.',
      bullets: [
        'Global PR network activation and media orchestration',
        'High-fidelity digital campaign deployment',
        'Exclusive event and experiential marketing curation',
        'Influencer and tastemaker strategic alignment'
      ],
      deliverable: 'Campaign Deployment & Real-Time Optimization'
    },
    {
      phase_number: 4,
      title: 'Elevate',
      description: 'Sustaining momentum. We continuously refine and protect the brand\'s new-found stature, ensuring long-term market dominance through ongoing intelligence, refinement, and proactive brand equity defense.',
      bullets: [
        'Continuous performance monitoring and analytics',
        'Quarterly strategic refinement and recalibration',
        'Brand equity protection and crisis preparedness',
        'New market expansion opportunity identification'
      ],
      deliverable: 'Quarterly Impact Reports & Growth Roadmap'
    }
  ],
  differentiators: [
    { title: 'Cultural Intelligence', description: 'We don\'t just translate language; we translate meaning across cultural contexts — ensuring your brand resonates authentically in every market.', icon: 'psychology' },
    { title: 'Data-Informed, Not Data-Driven', description: 'Quantitative rigor is our foundation, but human insight and intuition drive our decisions. We balance algorithms with artistry.', icon: 'analytics' },
    { title: 'Long-Term Partnership Model', description: 'We embed within your organization as strategic partners, not external consultants. Our success is measured by your sustained market dominance.', icon: 'handshake' }
  ]
};

export const Process: React.FC = () => {
  const { data } = useFetchContent<ProcessContent>('/api/content/process', defaultProcessContent);
  const phases = data?.phases || defaultProcessContent.phases;
  const differentiators = data?.differentiators || defaultProcessContent.differentiators;

  return (
    <main>
      {/* Hero Header Banner */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-surface-container-lowest)', borderBottom: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container" style={{ textAlign: 'center' }}>
          <span className="label-caps reveal" style={{ color: 'var(--color-accent)' }}>Methodology</span>
          <h1 className="display-lg reveal delay-100" style={{ margin: '24px 0' }}>The Architecture of Scale</h1>
          <p className="body-lg reveal delay-200" style={{ color: 'var(--color-text-muted)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.8 }}>
            A disciplined, four-phase methodology engineered to transition heritage brands into global leaders.
          </p>
        </div>
      </section>

      {/* Process Phases timeline flow */}
      <section className="section-padding">
        <div className="max-width-container process-grid grid-cols-12">
          <div className="intro-col reveal">
            <div className="sticky-headline">
              <span className="label-caps" style={{ color: 'var(--color-accent)' }}>Operational Path</span>
              <h2 className="headline-lg" style={{ marginTop: '16px', marginBottom: '32px' }}>How We Deliver Stature</h2>
              <p className="body-md" style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
                Our work follows a rigorous deployment path that matches corporate structure demands while preserving the creative integrity of the brand.
              </p>
            </div>
          </div>
          
          <div className="timeline-col">
            <div className="timeline-flow">
              {phases.map((phase, idx) => (
                <div key={idx} className="timeline-step reveal">
                  <span className="label-caps step-phase">Phase 0{phase.phase_number}</span>
                  <h3 className="headline-md step-title">{phase.title}</h3>
                  <p className="body-lg step-desc">{phase.description}</p>
                  
                  <div style={{ marginBottom: '24px' }}>
                    <h4 className="label-caps" style={{ color: 'var(--color-text)', marginBottom: '16px' }}>Core Activities</h4>
                    <ul style={{ listStyleType: 'none' }}>
                      {phase.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="body-md"
                          style={{
                            color: 'var(--color-text-muted)',
                            marginBottom: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ color: 'var(--color-accent)', fontSize: '18px' }}>
                            arrow_right_alt
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ padding: '20px', border: '1px solid rgba(197, 160, 89, 0.1)', backgroundColor: 'var(--color-surface-container)' }}>
                    <span className="label-caps" style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '4px' }}>
                      Phase Deliverable
                    </span>
                    <span className="body-md" style={{ fontWeight: 600 }}>{phase.deliverable}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="editorial-line" style={{ opacity: 0.15 }}></div>

      {/* Differentiators */}
      <section className="section-padding bg-surface-container-lowest" style={{ backgroundColor: 'var(--color-surface-container-lowest)' }}>
        <div className="max-width-container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }} className="reveal">
            <span className="label-caps" style={{ color: 'var(--color-accent)' }}>Alignment</span>
            <h2 className="headline-lg" style={{ marginTop: '16px' }}>Why Brands Trust Us</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }} className="reveal">
            {differentiators.map((diff, idx) => (
              <div key={idx} style={{ padding: '32px', border: '1px solid rgba(197, 160, 89, 0.1)', backgroundColor: 'var(--color-bg)' }}>
                <div style={{ color: 'var(--color-accent)', fontSize: '36px', marginBottom: '20px' }} className="material-symbols-outlined">
                  {diff.icon}
                </div>
                <h3 className="headline-md" style={{ fontSize: '22px', marginBottom: '12px' }}>{diff.title}</h3>
                <p className="body-md" style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>{diff.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding cta-section">
        <div className="max-width-container cta-container" style={{ textAlign: 'center' }}>
          <div className="editorial-line" style={{ marginBottom: '64px', opacity: 0.3 }}></div>
          <span className="label-caps" style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '16px' }}>Begin Engagement</span>
          <h2 className="headline-lg cta-title reveal" style={{ marginBottom: '24px' }}>Let's Initiate Phase 1.</h2>
          <p className="body-lg cta-desc reveal delay-100" style={{ color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto 40px' }}>
            Get in touch to schedule an initial brand discovery consultation with our partners.
          </p>
          <Link to="/contact" className="btn btn-primary label-caps reveal delay-200">Start the Conversation</Link>
          <div className="editorial-line" style={{ marginTop: '64px', opacity: 0.3 }}></div>
        </div>
      </section>
    </main>
  );
};
