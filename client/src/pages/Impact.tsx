import React from 'react';
import { Link } from 'react-router-dom';
import { useFetchContent } from '../hooks/useFetchContent';

interface MetricItem {
  metric_value: string;
  metric_label: string;
  description: string;
}

interface CaseStudy {
  client_sector: string;
  title: string;
  challenge: string;
  solution: string;
  result_bullets: string[];
}

interface Testimonial {
  quote_text: string;
  attribution: string;
}

interface Sector {
  name: string;
  icon: string;
  description: string;
}

interface ImpactContent {
  metrics: MetricItem[];
  caseStudies: CaseStudy[];
  testimonials: Testimonial[];
  sectors: Sector[];
}

const defaultImpactContent: ImpactContent = {
  metrics: [
    { metric_value: '40+', metric_label: 'Global Markets', description: 'Active strategic presence across every continent\'s most exclusive luxury hubs.' },
    { metric_value: '$2B+', metric_label: 'Managed Assets', description: 'Portfolio value for brands we have successfully scaled into global leaders.' },
    { metric_value: '94%', metric_label: 'Client Retention', description: 'Year-over-year partnership renewal rate among our Fortune 500 and luxury clientele.' },
    { metric_value: '320%', metric_label: 'Average ROA', description: 'Mean return on amplification investment across our active portfolio of managed brands.' }
  ],
  caseStudies: [
    {
      client_sector: 'Heritage Luxury Fashion',
      title: 'European Maison: Asian Market Entry',
      challenge: 'A 200-year-old French fashion house was losing relevance in emerging Asian luxury markets, with 10 consecutive quarters of declining market share in Singapore, Tokyo, and Shanghai.',
      solution: 'We conducted deep psychographic mapping of Chinese and Japanese ultra-high-net-worth consumers, redesigned the visual narrative to honor European craft heritage while embracing Asian aesthetic values, and orchestrated a 12-city trunk show series.',
      result_bullets: [
        '317% increase in Asian market revenue within 18 months',
        'Featured in Vogue China, WWD Japan, and Tatler Hong Kong',
        'Secured 4 new flagship retail partnerships in premier luxury malls'
      ]
    },
    {
      client_sector: 'Ultra-Premium Hospitality',
      title: 'Boutique Hotel Group: Private Equity Positioning',
      challenge: 'A 8-property European boutique hotel group was preparing for a private equity exit but lacked the brand narrative sophistication expected by institutional investors.',
      solution: 'We crafted a proprietary brand equity report, repositioned the group\'s public narrative from \'boutique hotels\' to \'curated heritage hospitality,\' and developed a 360-degree investor relations communications strategy.',
      result_bullets: [
        'Successful exit at 4.7x EBITDA multiple',
        'Coverage in Financial Times, Bloomberg, and Skift',
        'Post-acquisition brand retained under management contract'
      ]
    },
    {
      client_sector: 'Disruptive Fintech',
      title: 'Global Fintech Platform: Prestige Credibility',
      challenge: 'A rapidly scaling financial technology platform was struggling to gain trust among private wealth managers and family offices who perceived it as \'too Silicon Valley\' for their clientele.',
      solution: 'We engineered a comprehensive prestige repositioning, including a bespoke editorial partnership with The Economist, an exclusive Davos-week event series, and a white-glove client communications framework.',
      result_bullets: [
        '422% growth in ultra-high-net-worth client segment',
        'AUM crossed $5B threshold within 12 months',
        'Coverage in The Economist, Bloomberg Wealth, and Forbes'
      ]
    }
  ],
  testimonials: [
    { quote_text: 'Deb Culture didn\'t just market our brand — they redefined what our brand means to the world. Their cultural intelligence is unmatched.', attribution: '— CEO, European Luxury Conglomerate' },
    { quote_text: 'The depth of strategic thinking and the precision of execution exceeded every expectation. They are architects of influence in the truest sense.', attribution: '— Managing Partner, Global Private Equity Firm' },
    { quote_text: 'Working with Deb Culture was like having a partner who understood our heritage better than we did. The results speak for themselves.', attribution: '— Creative Director, Heritage Fashion Maison' }
  ],
  sectors: [
    { name: 'Luxury Fashion & Accessories', icon: 'apparel', description: 'Heritage maisons and contemporary luxury labels seeking global positioning' },
    { name: 'Fine Hospitality & Real Estate', icon: 'apartment', description: 'Ultra-premium hotels, resorts, and residential developments' },
    { name: 'Private Equity & Investment', icon: 'account_balance', description: 'Institutional investors seeking brand value creation and exit readiness' },
    { name: 'Heritage & Legacy Brands', icon: 'history', description: 'Multi-generational enterprises preserving tradition while pursuing growth' },
    { name: 'Ultra-Premium Automotive', icon: 'directions_car', description: 'Luxury automakers and mobility brands navigating global prestige markets' },
    { name: 'Bespoke Technology', icon: 'devices', description: 'Disruptive platforms seeking credibility and trust among elite audiences' }
  ]
};

export const Impact: React.FC = () => {
  const { data } = useFetchContent<ImpactContent>('/api/content/impact', defaultImpactContent);
  const metrics = data?.metrics || defaultImpactContent.metrics;
  const caseStudies = data?.caseStudies || defaultImpactContent.caseStudies;
  const testimonials = data?.testimonials || defaultImpactContent.testimonials;
  const sectors = data?.sectors || defaultImpactContent.sectors;

  return (
    <main>
      {/* Hero Header Banner */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-surface-container-lowest)', borderBottom: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container" style={{ textAlign: 'center' }}>
          <span className="label-caps reveal" style={{ color: 'var(--color-accent)' }}>Our Record</span>
          <h1 className="display-lg reveal delay-100" style={{ margin: '24px 0' }}>Measurable Impact</h1>
          <p className="body-lg reveal delay-200" style={{ color: 'var(--color-text-muted)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.8 }}>
            Discover the tangible outcomes, capital growth, and market influence we've co-created with world-class enterprises.
          </p>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="section-padding metrics-section" style={{ borderBottom: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container metrics-container">
          <div className="metrics-grid">
            {metrics.map((metric, idx) => (
              <div key={idx} className="metric-cell">
                <div className="metric-number">{metric.metric_value}</div>
                <h3 className="headline-md metric-label">{metric.metric_label}</h3>
                <p className="body-md metric-desc">{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="section-padding">
        <div className="max-width-container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }} className="reveal">
            <span className="label-caps" style={{ color: 'var(--color-accent)' }}>Case Inquiries</span>
            <h2 className="headline-lg" style={{ marginTop: '16px' }}>Selected Case Studies</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {caseStudies.map((cs, idx) => (
              <div
                key={idx}
                className="reveal"
                style={{
                  padding: '48px',
                  border: '1px solid rgba(197, 160, 89, 0.1)',
                  backgroundColor: 'var(--color-surface-container)',
                  borderRadius: 'var(--border-radius-sm)'
                }}
              >
                <span className="label-caps" style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '16px' }}>
                  {cs.client_sector}
                </span>
                <h3 className="headline-md" style={{ marginBottom: '32px' }}>{cs.title}</h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
                  <div>
                    <h4 className="label-caps" style={{ color: 'var(--color-text)', marginBottom: '12px' }}>The Challenge</h4>
                    <p className="body-md" style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '24px' }}>
                      {cs.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="label-caps" style={{ color: 'var(--color-text)', marginBottom: '12px' }}>Our Strategic Path</h4>
                    <p className="body-md" style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '24px' }}>
                      {cs.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="label-caps" style={{ color: 'var(--color-text)', marginBottom: '16px' }}>Key Results</h4>
                    <ul style={{ listStyleType: 'none' }}>
                      {cs.result_bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="body-md"
                          style={{
                            color: 'var(--color-text-muted)',
                            marginBottom: '12px',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            lineHeight: 1.6
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ color: 'var(--color-accent)', fontSize: '18px', marginTop: '3px' }}>
                            check_circle
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-surface-container-lowest" style={{ backgroundColor: 'var(--color-surface-container-lowest)', borderTop: '1px solid rgba(197, 160, 89, 0.1)', borderBottom: '1px solid rgba(197, 160, 89, 0.1)' }}>
        <div className="max-width-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
            {testimonials.map((test, idx) => (
              <div key={idx} style={{ padding: '40px', border: '1px solid rgba(197, 160, 89, 0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <p className="body-lg" style={{ fontStyle: 'italic', marginBottom: '24px', lineHeight: 1.8 }}>
                  "{test.quote_text}"
                </p>
                <span className="label-caps" style={{ color: 'var(--color-accent)' }}>
                  {test.attribution}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Sectors */}
      <section className="section-padding">
        <div className="max-width-container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }} className="reveal">
            <span className="label-caps" style={{ color: 'var(--color-accent)' }}>Sectors</span>
            <h2 className="headline-lg" style={{ marginTop: '16px' }}>Industry Expertise</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            {sectors.map((sector, idx) => (
              <div key={idx} style={{ padding: '32px', border: '1px solid rgba(197,160,89,0.08)', backgroundColor: 'var(--color-surface-container)' }}>
                <div style={{ color: 'var(--color-accent)', fontSize: '36px', marginBottom: '16px' }} className="material-symbols-outlined">
                  {sector.icon}
                </div>
                <h3 className="headline-md" style={{ fontSize: '20px', marginBottom: '12px' }}>{sector.name}</h3>
                <p className="body-md" style={{ color: 'var(--color-text-muted)' }}>{sector.description}</p>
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
          <h2 className="headline-lg cta-title reveal" style={{ marginBottom: '24px' }}>Let's Create Your Next Success Story.</h2>
          <p className="body-lg cta-desc reveal delay-100" style={{ color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto 40px' }}>
            Get in touch to learn how we can amplify your brand's global visibility.
          </p>
          <Link to="/contact" className="btn btn-primary label-caps reveal delay-200">Start the Conversation</Link>
          <div className="editorial-line" style={{ marginTop: '64px', opacity: 0.3 }}></div>
        </div>
      </section>
    </main>
  );
};
