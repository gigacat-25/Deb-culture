-- Deb Culture CMS — Seed Data
-- Populates database with all current website content

-- ==========================================================================
-- Site Settings
-- ==========================================================================
INSERT INTO site_settings (key, value) VALUES
  ('site_name', 'Deb Culture & Co.'),
  ('tagline', 'Global Visibility. Amplified Impact.'),
  ('meta_description', 'Deb Culture & Co. — Architecting Global Influence. Bespoke strategic marketing and brand advisory for ambitious luxury brands seeking global visibility and amplified impact.'),
  ('og_title', 'Deb Culture & Co. | Global Visibility & Amplified Impact'),
  ('og_description', 'Helping ambitious brands scale influence, prestige, and market presence through bespoke strategic narratives.'),
  ('copyright', '© 2026 Deb Culture & Co. Global Visibility. Amplified Impact.');

-- ==========================================================================
-- Home Page — Hero
-- ==========================================================================
INSERT INTO hero (subtitle, headline, description, cta_primary_text, cta_secondary_text, background_image) VALUES (
  'Architecting Global Influence',
  'Global Visibility.' || char(10) || 'Amplified Impact.',
  'Helping ambitious brands scale influence, prestige, and market presence through bespoke strategic narratives.',
  'Book a Consultation',
  'Explore Services',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAb79U5DuDSFZ1NjgJ4pKUvDBYxdBpKQ8Bbu462Y174xEUSe6YhIZ73LhBK9-fLw6OcaUvDkiF1S7LVHmwl9dK8VeGPOHDp8ruQy7rb5gHZRd6DCTqzgLHPDfmr7l2FHI5OvdBsMnMhsT5dXTQ7sC-o_W0yozE8veawbWpn_ENpCrS5WVafIda33p14VvplehJY_V7ZpISnad1fEad--5-KDW4xjha-eROV8LpiDC2Addw64UGe3Pd2YVNBByyYRQD1'
);

-- ==========================================================================
-- Home Page — Teasers (5 teasers linking to section pages)
-- ==========================================================================
INSERT INTO teasers (page_key, label, headline, description, button_text, button_link, sort_order) VALUES
  ('about', 'Our Heritage', 'The Strategic Partner for Global Prestige', 'We architect influence. Discover how our heritage shapes global brands.', 'Explore Our Heritage', 'about.html', 1),
  ('services', 'Our Craft', 'Bespoke Services', 'Custom-tailored solutions designed to navigate the complexities of global luxury markets and high-influence demographics.', 'Explore Services', 'services.html', 2),
  ('impact', 'Our Impact', '40+ Global Markets. $2B+ Managed Assets.', 'Explore the measurable results we''ve delivered for world-class brands.', 'View Our Impact', 'impact.html', 3),
  ('process', 'Methodology', 'The Architecture of Scale', 'A proven four-phase methodology: Discover, Strategize, Amplify, Elevate.', 'See Our Process', 'process.html', 4),
  ('contact', 'Start the Conversation', 'Ready to Elevate Your Brand?', 'Secure your place among the world''s most influential legacies.', 'Contact Us', 'contact.html', 5);

-- ==========================================================================
-- About Page — Brand Story
-- ==========================================================================
INSERT INTO about_content (section_type, sort_order, title, subtitle, content, quote_text, quote_attribution, metadata) VALUES
  ('brand_story', 1, 'The Strategic Partner for Global Prestige', 'The Partner for Prestige',
   'At Deb Culture & Co., we don''t just market; we curate legacies. Our approach merges historical gravitas with modern digital precision, ensuring your brand isn''t just seen, but felt globally.',
   'We architect influence. Our bespoke marketing strategies transcend borders, establishing profound connections between visionary brands and discerning audiences.',
   NULL,
   '{"paragraph2": "By working at the intersection of prestige positioning and strategic marketing, we help brands preserve their traditional assets while successfully capturing new market share."}'
  );

-- About Page — Values (3 pillars)
INSERT INTO about_content (section_type, sort_order, title, content, metadata) VALUES
  ('value', 2, 'Cultural Intelligence',
   'We decode the unspoken language of global prestige markets, ensuring your brand resonates across borders while respecting regional sensibilities.',
   '{"icon": "psychology"}'),
  ('value', 3, 'Strategic Precision',
   'Every campaign is engineered with military-grade rigor. We merge meticulous research, intelligence gathering, and flawless execution.',
   '{"icon": "precision_manufacturing"}'),
  ('value', 4, 'Legacy Architecture',
   'We don''t chase short-lived campaigns or viral spikes. We build enduring digital and market institutions that withstand market volatility.',
   '{"icon": "architecture"}');

-- About Page — Leadership Quote
INSERT INTO about_content (section_type, sort_order, quote_text, quote_attribution) VALUES
  ('quote', 5,
   'We don''t chase trends. We set the standard for what prestige looks like in the modern era.',
   '— Founding Partner, Deb Culture & Co.');

-- About Page — Company Milestones
INSERT INTO about_content (section_type, sort_order, title, content, metadata) VALUES
  ('milestone', 6, 'Founded in London',
   'Deb Culture & Co. opened its doors in London with a select group of luxury brand consultants, serving exclusive British heritage labels.',
   '{"year": "2018"}'),
  ('milestone', 7, 'First Fortune 500 Client',
   'Partnered with a historic luxury automaker to redesign their digital narrative, resulting in a record-setting product launch.',
   '{"year": "2019"}'),
  ('milestone', 8, 'Expanded to 15 Global Markets',
   'Established regional expertise hubs in Milan, Paris, and Singapore to handle localized cross-border luxury communications.',
   '{"year": "2020"}'),
  ('milestone', 9, '$1B+ Managed Portfolio',
   'Crossed the threshold of one billion dollars in cumulative brand assets under active advisory and strategic campaign management.',
   '{"year": "2022"}'),
  ('milestone', 10, 'Active in 40+ Markets',
   'Expanded reach across private equity, boutique real estate, and fine hospitality networks on five continents.',
   '{"year": "2024"}'),
  ('milestone', 11, 'The Benchmark for Luxury Advisory',
   'Recognized globally as the premier boutique consultancy for high-end brand legacy preservation and digital acceleration.',
   '{"year": "2026"}');

-- ==========================================================================
-- Services Page — 4 Service Cards
-- ==========================================================================
INSERT INTO services (icon, title, subtitle, description, bullet_points, sort_order) VALUES
  ('strategy', 'Strategic Marketing', 'Market Intelligence & Positioning',
   'Deep-market intelligence and positioning for brands that demand authority. We analyze competitive landscapes, luxury consumer psychographics, and target demographics to engineer a bespoke position of global influence.',
   '["Competitive Landscape Mapping", "Audience Psychographic Profiling", "Brand Positioning Architecture"]',
   1),
  ('language', 'Digital Excellence', 'High-Fidelity Digital Experiences',
   'High-fidelity digital experiences that mirror physical prestige and detail. From bespoke web architecture to digital brand guardianship, we ensure your digital presence communicates the same prestige as your physical brand experience.',
   '["Luxury Web Architecture", "Digital Brand Guardianship", "Omnichannel Cohesion"]',
   2),
  ('handshake', 'Strategic Partnerships', 'Exclusive Alliance Curation',
   'Curating exclusive alliances between world-class visionaries and brands. We identify, vet, and broker relationships with aligned luxury houses, tastemakers, and institutions that elevate brand perception.',
   '["Cross-Industry Alliance Building", "Talent & Brand Alignment", "Co-Branding Architecture"]',
   3),
  ('public', 'Global Amplification', 'Cross-Border Cultural Translation',
   'Seamless cross-border amplification and cultural translation strategies. We deploy campaigns that resonate globally while respecting regional sensibilities — not just language translation, but cultural meaning transfer.',
   '["Cultural Translation Strategy", "Regional Market Adaptation", "Global PR Network Activation"]',
   4);

-- ==========================================================================
-- Impact Page — Metrics
-- ==========================================================================
INSERT INTO metrics (metric_value, metric_label, description, sort_order) VALUES
  ('40+', 'Global Markets', 'Active strategic presence across every continent''s most exclusive luxury hubs.', 1),
  ('$2B+', 'Managed Assets', 'Portfolio value for brands we have successfully scaled into global leaders.', 2),
  ('94%', 'Client Retention', 'Year-over-year partnership renewal rate among our Fortune 500 and luxury clientele.', 3),
  ('320%', 'Average ROA', 'Mean return on amplification investment across our active portfolio of managed brands.', 4);

-- ==========================================================================
-- Impact Page — Case Studies
-- ==========================================================================
INSERT INTO case_studies (client_sector, title, challenge, solution, result_bullets, sort_order) VALUES
  ('Heritage Luxury Fashion', 'European Maison: Asian Market Entry',
   'A 200-year-old French fashion house was losing relevance in emerging Asian luxury markets, with 10 consecutive quarters of declining market share in Singapore, Tokyo, and Shanghai.',
   'We conducted deep psychographic mapping of Chinese and Japanese ultra-high-net-worth consumers, redesigned the visual narrative to honor European craft heritage while embracing Asian aesthetic values, and orchestrated a 12-city trunk show series.',
   '["317% increase in Asian market revenue within 18 months", "Featured in Vogue China, WWD Japan, and Tatler Hong Kong", "Secured 4 new flagship retail partnerships in premier luxury malls"]',
   1),
  ('Ultra-Premium Hospitality', 'Boutique Hotel Group: Private Equity Positioning',
   'A 8-property European boutique hotel group was preparing for a private equity exit but lacked the brand narrative sophistication expected by institutional investors.',
   'We crafted a proprietary brand equity report, repositioned the group''s public narrative from ''boutique hotels'' to ''curated heritage hospitality,'' and developed a 360-degree investor relations communications strategy.',
   '["Successful exit at 4.7x EBITDA multiple", "Coverage in Financial Times, Bloomberg, and Skift", "Post-acquisition brand retained under management contract"]',
   2),
  ('Disruptive Fintech', 'Global Fintech Platform: Prestige Credibility',
   'A rapidly scaling financial technology platform was struggling to gain trust among private wealth managers and family offices who perceived it as ''too Silicon Valley'' for their clientele.',
   'We engineered a comprehensive prestige repositioning, including a bespoke editorial partnership with The Economist, an exclusive Davos-week event series, and a white-glove client communications framework.',
   '["422% growth in ultra-high-net-worth client segment", "AUM crossed $5B threshold within 12 months", "Coverage in The Economist, Bloomberg Wealth, and Forbes"]',
   3);

-- ==========================================================================
-- Impact Page — Testimonials
-- ==========================================================================
INSERT INTO testimonials (quote_text, attribution, sort_order) VALUES
  ('Deb Culture didn''t just market our brand — they redefined what our brand means to the world. Their cultural intelligence is unmatched.',
   '— CEO, European Luxury Conglomerate',
   1),
  ('The depth of strategic thinking and the precision of execution exceeded every expectation. They are architects of influence in the truest sense.',
   '— Managing Partner, Global Private Equity Firm',
   2),
  ('Working with Deb Culture was like having a partner who understood our heritage better than we did. The results speak for themselves.',
   '— Creative Director, Heritage Fashion Maison',
   3);

-- ==========================================================================
-- Impact Page — Industry Sectors
-- ==========================================================================
INSERT INTO sectors (name, icon, description, sort_order) VALUES
  ('Luxury Fashion & Accessories', 'apparel', 'Heritage maisons and contemporary luxury labels seeking global positioning', 1),
  ('Fine Hospitality & Real Estate', 'apartment', 'Ultra-premium hotels, resorts, and residential developments', 2),
  ('Private Equity & Investment', 'account_balance', 'Institutional investors seeking brand value creation and exit readiness', 3),
  ('Heritage & Legacy Brands', 'history', 'Multi-generational enterprises preserving tradition while pursuing growth', 4),
  ('Ultra-Premium Automotive', 'directions_car', 'Luxury automakers and mobility brands navigating global prestige markets', 5),
  ('Bespoke Technology', 'devices', 'Disruptive platforms seeking credibility and trust among elite audiences', 6);

-- ==========================================================================
-- Process Page — 4 Phases
-- ==========================================================================
INSERT INTO process_phases (phase_number, title, description, bullets, deliverable, sort_order) VALUES
  (1, 'Discover',
   'A deep immersion into your heritage, values, and untapped market potential. We uncover the soul of the brand to find its unique global voice, analyzing everything from historical narrative through to current market positioning.',
   '["Brand heritage and origin narrative mapping", "Untapped market potential and white-space analysis", "Audience psychographic and behavioral profiling", "Competitive landscape intelligence gathering"]',
   'Comprehensive Brand Intelligence Dossier',
   1),
  (2, 'Strategize',
   'Architecting a bespoke roadmap. We define the channels, narratives, and partnerships that will facilitate exponential prestige growth, creating a military-grade operational blueprint calibrated to your specific market ambitions.',
   '["Bespoke market entry and expansion roadmap", "Narrative architecture and brand voice framework", "Channel selection and prioritization matrix", "Strategic partnership and alliance blueprint"]',
   'Strategic Roadmap & Narrative Architecture',
   2),
  (3, 'Amplify',
   'High-fidelity execution. We deploy campaigns that resonate globally, utilizing exclusive networks and digital excellence to secure visibility across every target market and demographic segment simultaneously.',
   '["Global PR network activation and media orchestration", "High-fidelity digital campaign deployment", "Exclusive event and experiential marketing curation", "Influencer and tastemaker strategic alignment"]',
   'Campaign Deployment & Real-Time Optimization',
   3),
  (4, 'Elevate',
   'Sustaining momentum. We continuously refine and protect the brand''s new-found stature, ensuring long-term market dominance through ongoing intelligence, refinement, and proactive brand equity defense.',
   '["Continuous performance monitoring and analytics", "Quarterly strategic refinement and recalibration", "Brand equity protection and crisis preparedness", "New market expansion opportunity identification"]',
   'Quarterly Impact Reports & Growth Roadmap',
   4);

-- ==========================================================================
-- Process Page — Differentiators
-- ==========================================================================
INSERT INTO differentiators (title, description, icon, sort_order) VALUES
  ('Cultural Intelligence', 'We don''t just translate language; we translate meaning across cultural contexts — ensuring your brand resonates authentically in every market.', 'psychology', 1),
  ('Data-Informed, Not Data-Driven', 'Quantitative rigor is our foundation, but human insight and intuition drive our decisions. We balance algorithms with artistry.', 'analytics', 2),
  ('Long-Term Partnership Model', 'We embed within your organization as strategic partners, not external consultants. Our success is measured by your sustained market dominance.', 'handshake', 3);

-- ==========================================================================
-- Contact Page — Office Locations
-- ==========================================================================
INSERT INTO contact_info (info_type, label, value, sort_order) VALUES
  ('office', 'Global Headquarters', 'London, United Kingdom', 1),
  ('office', 'European Office', 'Milan, Italy', 2),
  ('office', 'North American Office', 'New York, United States', 3),
  ('office', 'Middle East Office', 'Dubai, United Arab Emirates', 4),
  ('office', 'Asia-Pacific Office', 'Singapore', 5),
  ('email', 'Inquiries', 'inquiries@debculture.co', 6),
  ('response_time', 'Response Time', 'Executive partners respond within 24 hours for qualified inquiries.', 7);

-- ==========================================================================
-- Contact Page — FAQ
-- ==========================================================================
INSERT INTO contact_info (info_type, label, value, sort_order) VALUES
  ('faq', 'What happens after I submit an inquiry?',
   'Your inquiry is reviewed by an Executive Partner within 24 hours. If there is a mutual fit, we will schedule a confidential discovery call to discuss your brand objectives in detail.',
   10),
  ('faq', 'Is there a cost for the initial consultation?',
   'The initial discovery call is complimentary for qualified luxury and prestige brands. We believe in demonstrating our value before discussing commercial terms.',
   11),
  ('faq', 'What information should I prepare?',
   'A brief overview of your brand heritage, current market challenges, and scale objectives is helpful. We will guide the discovery conversation — no formal presentation is required.',
   12),
  ('faq', 'How long is a typical engagement?',
   'Engagements typically span 6–18 months depending on scope and complexity. Phase 1 (Discover) takes 4–6 weeks, with subsequent phases running in iterative refinement cycles.',
   13);
