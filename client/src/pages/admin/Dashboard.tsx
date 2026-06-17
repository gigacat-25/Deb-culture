import React, { useState, useEffect } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';

interface TabConfig {
  id: string;
  label: string;
  icon: string;
}

const TABS: TabConfig[] = [
  { id: 'settings', label: 'Settings', icon: 'settings' },
  { id: 'hero', label: 'Hero', icon: 'campaign' },
  { id: 'heritage', label: 'Heritage', icon: 'history' },
  { id: 'services', label: 'Services', icon: 'design_services' },
  { id: 'impact', label: 'Impact', icon: 'analytics' },
  { id: 'process', label: 'Process', icon: 'timeline' },
  { id: 'contact', label: 'Contact', icon: 'contact_page' }
];

const API_URL = import.meta.env.VITE_API_URL || '';
const apiFetch = (path: string, init?: RequestInit) => {
  const target = path.startsWith('/') ? `${API_URL}${path}` : path;
  return fetch(target, init);
};

export const Dashboard: React.FC = () => {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState('settings');
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // States for CMS fields (prepopulated with default structures)
  const [settings, setSettings] = useState<Record<string, string>>({
    site_name: 'Deb Culture & Co.',
    tagline: 'Global Visibility. Amplified Impact.',
    meta_description: '',
    copyright: ''
  });

  const [hero, setHero] = useState({
    subtitle: '',
    headline: '',
    description: '',
    cta_primary_text: '',
    cta_secondary_text: '',
    background_image: ''
  });

  const [about, setAbout] = useState({
    storyTitle: '',
    storySubtitle: '',
    storyContent: '',
    storyQuote: '',
    storyParagraph2: '',
    quoteText: '',
    quoteAttribution: ''
  });

  const [services, setServices] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<any[]>([]);
  const [caseStudies, setCaseStudies] = useState<any[]>([]);
  const [processPhases, setProcessPhases] = useState<any[]>([]);

  // Check if Clerk is active in development (mock auth if clerk is not loaded or configured)
  const isAuthEnabled = isLoaded && !!import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
  const isUserAuthenticated = !isAuthEnabled || isSignedIn;

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      // Fetch site settings
      const settingsRes = await apiFetch('/api/content/settings');
      if (settingsRes.ok) setSettings(await settingsRes.json());

      // Fetch Hero
      const homeRes = await apiFetch('/api/content/home');
      if (homeRes.ok) {
        const homeData = await homeRes.json();
        if (homeData.hero) setHero(homeData.hero);
      }

      // Fetch About
      const aboutRes = await apiFetch('/api/content/about');
      if (aboutRes.ok) {
        const aboutData = await aboutRes.json();
        setAbout({
          storyTitle: aboutData.brandStory?.title || '',
          storySubtitle: aboutData.brandStory?.subtitle || '',
          storyContent: aboutData.brandStory?.content || '',
          storyQuote: aboutData.brandStory?.quote_text || '',
          storyParagraph2: aboutData.brandStory?.metadata?.paragraph2 || '',
          quoteText: aboutData.quote?.quote_text || '',
          quoteAttribution: aboutData.quote?.quote_attribution || ''
        });
      }

      // Fetch Services
      const servicesRes = await apiFetch('/api/content/services');
      if (servicesRes.ok) {
        const servicesData = await servicesRes.json();
        setServices(servicesData.services || []);
      }

      // Fetch Impact (metrics and case studies)
      const impactRes = await apiFetch('/api/content/impact');
      if (impactRes.ok) {
        const impactData = await impactRes.json();
        setMetrics(impactData.metrics || []);
        setCaseStudies(impactData.caseStudies || []);
      }

      // Fetch Process
      const processRes = await apiFetch('/api/content/process');
      if (processRes.ok) {
        const processData = await processRes.json();
        setProcessPhases(processData.phases || []);
      }
    } catch (err) {
      console.error('Failed to load dashboard details:', err);
    } finally {
      setLoading(false);
    }
  };

  const getAuthHeaders = async () => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    if (isAuthEnabled) {
      const token = await getToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return headers;
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('Saving settings...');
    try {
      const headers = await getAuthHeaders();
      for (const [key, value] of Object.entries(settings)) {
        await apiFetch('/api/admin/settings', {
          method: 'PUT',
          headers,
          body: JSON.stringify({ key, value })
        });
      }
      setSaveStatus('Settings successfully saved.');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      setSaveStatus('Failed to save settings.');
    }
  };

  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('Saving hero...');
    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch('/api/admin/hero', {
        method: 'PUT',
        headers,
        body: JSON.stringify(hero)
      });
      if (res.ok) {
        setSaveStatus('Hero successfully saved.');
      } else {
        setSaveStatus('Save failed.');
      }
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      setSaveStatus('Failed to save hero.');
    }
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('Saving heritage...');
    try {
      const headers = await getAuthHeaders();
      
      // Update Brand Story (id = 1 in database)
      await apiFetch('/api/admin/about/1', {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          title: about.storyTitle,
          subtitle: about.storySubtitle,
          content: about.storyContent,
          quote_text: about.storyQuote,
          metadata: { paragraph2: about.storyParagraph2 }
        })
      });

      // Update Leadership Quote (id = 5 in database)
      await apiFetch('/api/admin/about/5', {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          quote_text: about.quoteText,
          quote_attribution: about.quoteAttribution
        })
      });

      setSaveStatus('Heritage content successfully saved.');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      setSaveStatus('Failed to save heritage.');
    }
  };

  const handleSaveServiceCard = async (id: number, updatedCard: any) => {
    setSaveStatus(`Saving service card ${id}...`);
    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch(`/api/admin/services/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updatedCard)
      });
      if (res.ok) {
        setSaveStatus('Service successfully saved.');
        fetchInitialData();
      } else {
        setSaveStatus('Failed to save.');
      }
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      setSaveStatus('Error saving service.');
    }
  };

  const handleSaveMetric = async (id: number, updatedMetric: any) => {
    setSaveStatus(`Saving metric...`);
    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch(`/api/admin/metrics/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updatedMetric)
      });
      if (res.ok) {
        setSaveStatus('Metric successfully saved.');
        fetchInitialData();
      } else {
        setSaveStatus('Failed to save.');
      }
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      setSaveStatus('Error saving metric.');
    }
  };

  const handleSaveCaseStudy = async (id: number, updatedCase: any) => {
    setSaveStatus(`Saving case study...`);
    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch(`/api/admin/case-studies/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updatedCase)
      });
      if (res.ok) {
        setSaveStatus('Case study successfully saved.');
        fetchInitialData();
      } else {
        setSaveStatus('Failed to save.');
      }
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      setSaveStatus('Error saving case study.');
    }
  };

  const handleSaveProcessPhase = async (id: number, updatedPhase: any) => {
    setSaveStatus(`Saving process phase...`);
    try {
      const headers = await getAuthHeaders();
      const res = await apiFetch(`/api/admin/process-phases/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updatedPhase)
      });
      if (res.ok) {
        setSaveStatus('Process phase successfully saved.');
        fetchInitialData();
      } else {
        setSaveStatus('Failed to save.');
      }
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      setSaveStatus('Error saving phase.');
    }
  };

  if (!isUserAuthenticated) {

    return (
      <div style={{ textAlign: 'center', padding: '100px 24px', backgroundColor: 'var(--color-bg)' }}>
        <h2 className="headline-md">Access Restricted</h2>
        <p className="body-md" style={{ color: 'var(--color-text-muted)', margin: '16px 0' }}>
          Clerk security verification is active. Please authenticate via Clerk log in.
        </p>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', padding: '40px var(--spacing-mobile)', color: 'var(--color-text)' }}>
      <div className="max-width-container">
        
        {/* Header bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(197, 160, 89, 0.2)', paddingBottom: '24px', marginBottom: '32px' }}>
          <div>
            <h1 className="headline-lg" style={{ color: 'var(--color-accent)' }}>CMS Dashboard</h1>
            <p className="body-md" style={{ color: 'var(--color-text-muted)' }}>
              Managing content for {settings.site_name}
            </p>
          </div>
          {isSignedIn && user && (
            <div style={{ textAlign: 'right' }}>
              <span className="label-caps" style={{ display: 'block', fontSize: '10px', color: 'var(--color-accent)' }}>Logged in as</span>
              <span className="body-md" style={{ fontWeight: 600 }}>{user.primaryEmailAddress?.emailAddress}</span>
            </div>
          )}
        </div>

        {/* Status Toast Alert */}
        {saveStatus && (
          <div style={{ position: 'fixed', bottom: '24px', right: '24px', backgroundColor: 'var(--color-surface-container-high)', border: '1px solid var(--color-accent)', padding: '16px 24px', zIndex: 10000, boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
            <span className="body-md" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>{saveStatus}</span>
          </div>
        )}

        {/* Layout: Sidebar and main pane */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '40px' }}>
          
          {/* Tab Sidebar */}
          <div style={{ gridColumn: 'span 3' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderRight: '1px solid rgba(197, 160, 89, 0.1)', paddingRight: '20px' }}>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '16px 20px',
                    background: activeTab === tab.id ? 'var(--color-primary)' : 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: activeTab === tab.id ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    transition: 'all 0.3s ease',
                    fontWeight: activeTab === tab.id ? 600 : 400
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{tab.icon}</span>
                  <span className="label-caps">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Editor Panels */}
          <div style={{ gridColumn: 'span 9', minHeight: '500px' }}>
            {loading ? (
              <p className="body-md" style={{ color: 'var(--color-text-muted)' }}>Loading CMS records...</p>
            ) : (
              <>
                {/* SETTINGS PANEL */}
                {activeTab === 'settings' && (
                  <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <h2 className="headline-md">Global Site Settings</h2>
                    <div className="form-group">
                      <label className="label-caps form-label">Site Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={settings.site_name || ''}
                        onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Tagline</label>
                      <input
                        type="text"
                        className="form-input"
                        value={settings.tagline || ''}
                        onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Meta Description</label>
                      <textarea
                        className="form-input"
                        value={settings.meta_description || ''}
                        onChange={(e) => setSettings({ ...settings, meta_description: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Copyright</label>
                      <input
                        type="text"
                        className="form-input"
                        value={settings.copyright || ''}
                        onChange={(e) => setSettings({ ...settings, copyright: e.target.value })}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary label-caps" style={{ alignSelf: 'flex-start' }}>
                      Save Settings
                    </button>
                  </form>
                )}

                {/* HERO PANEL */}
                {activeTab === 'hero' && (
                  <form onSubmit={handleSaveHero} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <h2 className="headline-md">Home Hero Banner</h2>
                    <div className="form-group">
                      <label className="label-caps form-label">Subtitle</label>
                      <input
                        type="text"
                        className="form-input"
                        value={hero.subtitle}
                        onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Headline (Use \n for line breaks)</label>
                      <textarea
                        className="form-input"
                        value={hero.headline}
                        onChange={(e) => setHero({ ...hero, headline: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Description</label>
                      <textarea
                        className="form-input"
                        value={hero.description}
                        onChange={(e) => setHero({ ...hero, description: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Primary CTA Text</label>
                      <input
                        type="text"
                        className="form-input"
                        value={hero.cta_primary_text}
                        onChange={(e) => setHero({ ...hero, cta_primary_text: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Secondary CTA Text</label>
                      <input
                        type="text"
                        className="form-input"
                        value={hero.cta_secondary_text}
                        onChange={(e) => setHero({ ...hero, cta_secondary_text: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Background Image URL</label>
                      <input
                        type="text"
                        className="form-input"
                        value={hero.background_image}
                        onChange={(e) => setHero({ ...hero, background_image: e.target.value })}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary label-caps" style={{ alignSelf: 'flex-start' }}>
                      Save Hero Section
                    </button>
                  </form>
                )}

                {/* HERITAGE PANEL */}
                {activeTab === 'heritage' && (
                  <form onSubmit={handleSaveAbout} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <h2 className="headline-md">Heritage & Story Page</h2>
                    
                    <h3 className="label-caps" style={{ color: 'var(--color-accent)', borderBottom: '1px solid rgba(197, 160, 89, 0.1)', paddingBottom: '8px', marginTop: '16px' }}>Brand Story</h3>
                    <div className="form-group">
                      <label className="label-caps form-label">Story Subtitle</label>
                      <input
                        type="text"
                        className="form-input"
                        value={about.storySubtitle}
                        onChange={(e) => setAbout({ ...about, storySubtitle: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Story Headline</label>
                      <input
                        type="text"
                        className="form-input"
                        value={about.storyTitle}
                        onChange={(e) => setAbout({ ...about, storyTitle: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Story Blockquote Quote</label>
                      <textarea
                        className="form-input"
                        value={about.storyQuote}
                        onChange={(e) => setAbout({ ...about, storyQuote: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Story Paragraph 1</label>
                      <textarea
                        className="form-input"
                        value={about.storyContent}
                        onChange={(e) => setAbout({ ...about, storyContent: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Story Paragraph 2</label>
                      <textarea
                        className="form-input"
                        value={about.storyParagraph2}
                        onChange={(e) => setAbout({ ...about, storyParagraph2: e.target.value })}
                      />
                    </div>

                    <h3 className="label-caps" style={{ color: 'var(--color-accent)', borderBottom: '1px solid rgba(197, 160, 89, 0.1)', paddingBottom: '8px', marginTop: '16px' }}>Leadership Quote</h3>
                    <div className="form-group">
                      <label className="label-caps form-label">Quote Text</label>
                      <textarea
                        className="form-input"
                        value={about.quoteText}
                        onChange={(e) => setAbout({ ...about, quoteText: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-caps form-label">Quote Attribution</label>
                      <input
                        type="text"
                        className="form-input"
                        value={about.quoteAttribution}
                        onChange={(e) => setAbout({ ...about, quoteAttribution: e.target.value })}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary label-caps" style={{ alignSelf: 'flex-start' }}>
                      Save Heritage Details
                    </button>
                  </form>
                )}

                {/* SERVICES PANEL */}
                {activeTab === 'services' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    <h2 className="headline-md">Bespoke Services Cards</h2>
                    {services.map((service) => (
                      <ServiceEditorCard
                        key={service.id}
                        service={service}
                        onSave={(updated) => handleSaveServiceCard(service.id, updated)}
                      />
                    ))}
                  </div>
                )}

                {/* IMPACT PANEL */}
                {activeTab === 'impact' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    <div>
                      <h2 className="headline-md" style={{ marginBottom: '24px' }}>Metrics Grid</h2>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
                        {metrics.map((m) => (
                          <MetricEditorCard
                            key={m.id}
                            metric={m}
                            onSave={(updated) => handleSaveMetric(m.id, updated)}
                          />
                        ))}
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid rgba(197, 160, 89, 0.2)', paddingTop: '40px' }}>
                      <h2 className="headline-md" style={{ marginBottom: '24px' }}>Case Studies</h2>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        {caseStudies.map((cs) => (
                          <CaseStudyEditorCard
                            key={cs.id}
                            caseStudy={cs}
                            onSave={(updated) => handleSaveCaseStudy(cs.id, updated)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* PROCESS PANEL */}
                {activeTab === 'process' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    <h2 className="headline-md">Methodology Phases</h2>
                    {processPhases.map((phase) => (
                      <PhaseEditorCard
                        key={phase.id}
                        phase={phase}
                        onSave={(updated) => handleSaveProcessPhase(phase.id, updated)}
                      />
                    ))}
                  </div>
                )}

                {/* CONTACT PANEL */}
                {activeTab === 'contact' && (
                  <div>
                    <h2 className="headline-md" style={{ marginBottom: '24px' }}>Office Locations & FAQ</h2>
                    <p className="body-md" style={{ color: 'var(--color-text-muted)' }}>
                      Contact information is populated from seeding. Visit the database directly to edit additional office records.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

// Subcomponent: Service Editor Card
const ServiceEditorCard: React.FC<{ service: any; onSave: (updated: any) => void }> = ({ service, onSave }) => {
  const [title, setTitle] = useState(service.title);
  const [subtitle, setSubtitle] = useState(service.subtitle);
  const [description, setDescription] = useState(service.description);
  const [icon, setIcon] = useState(service.icon);

  return (
    <div style={{ padding: '24px', border: '1px solid rgba(197, 160, 89, 0.15)', backgroundColor: 'var(--color-surface-container)' }}>
      <h3 className="headline-md" style={{ fontSize: '20px', marginBottom: '16px' }}>Service Card: {title}</h3>
      <div className="form-group">
        <label className="label-caps form-label">Title</label>
        <input type="text" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Subtitle</label>
        <input type="text" className="form-input" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Icon Identifier (Material Symbol)</label>
        <input type="text" className="form-input" value={icon} onChange={(e) => setIcon(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Description</label>
        <textarea className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <button onClick={() => onSave({ title, subtitle, description, icon })} className="btn btn-secondary label-caps">
        Update Card
      </button>
    </div>
  );
};

// Subcomponent: Metric Editor Card
const MetricEditorCard: React.FC<{ metric: any; onSave: (updated: any) => void }> = ({ metric, onSave }) => {
  const [value, setValue] = useState(metric.metric_value);
  const [label, setLabel] = useState(metric.metric_label);
  const [description, setDescription] = useState(metric.description);

  return (
    <div style={{ padding: '20px', border: '1px solid rgba(197, 160, 89, 0.15)', backgroundColor: 'var(--color-surface-container)' }}>
      <div className="form-group">
        <label className="label-caps form-label">Value (e.g. 40+)</label>
        <input type="text" className="form-input" value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Label</label>
        <input type="text" className="form-input" value={label} onChange={(e) => setLabel(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Description</label>
        <textarea className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <button onClick={() => onSave({ metric_value: value, metric_label: label, description })} className="btn btn-secondary label-caps">
        Update Metric
      </button>
    </div>
  );
};

// Subcomponent: Case Study Editor Card
const CaseStudyEditorCard: React.FC<{ caseStudy: any; onSave: (updated: any) => void }> = ({ caseStudy, onSave }) => {
  const [sector, setSector] = useState(caseStudy.client_sector);
  const [title, setTitle] = useState(caseStudy.title);
  const [challenge, setChallenge] = useState(caseStudy.challenge);
  const [solution, setSolution] = useState(caseStudy.solution);

  return (
    <div style={{ padding: '24px', border: '1px solid rgba(197, 160, 89, 0.15)', backgroundColor: 'var(--color-surface-container)' }}>
      <h3 className="headline-md" style={{ fontSize: '20px', marginBottom: '16px' }}>{title}</h3>
      <div className="form-group">
        <label className="label-caps form-label">Client Sector</label>
        <input type="text" className="form-input" value={sector} onChange={(e) => setSector(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Case Study Title</label>
        <input type="text" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">The Challenge</label>
        <textarea className="form-input" value={challenge} onChange={(e) => setChallenge(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Our Solution Path</label>
        <textarea className="form-input" value={solution} onChange={(e) => setSolution(e.target.value)} />
      </div>
      <button onClick={() => onSave({ client_sector: sector, title, challenge, solution })} className="btn btn-secondary label-caps">
        Update Case Study
      </button>
    </div>
  );
};

// Subcomponent: Process Phase Editor Card
const PhaseEditorCard: React.FC<{ phase: any; onSave: (updated: any) => void }> = ({ phase, onSave }) => {
  const [title, setTitle] = useState(phase.title);
  const [description, setDescription] = useState(phase.description);
  const [deliverable, setDeliverable] = useState(phase.deliverable);

  return (
    <div style={{ padding: '24px', border: '1px solid rgba(197, 160, 89, 0.15)', backgroundColor: 'var(--color-surface-container)' }}>
      <h3 className="headline-md" style={{ fontSize: '20px', marginBottom: '16px' }}>Phase 0{phase.phase_number}: {title}</h3>
      <div className="form-group">
        <label className="label-caps form-label">Title</label>
        <input type="text" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Description</label>
        <textarea className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="label-caps form-label">Phase Deliverable</label>
        <input type="text" className="form-input" value={deliverable} onChange={(e) => setDeliverable(e.target.value)} />
      </div>
      <button onClick={() => onSave({ title, description, deliverable })} className="btn btn-secondary label-caps">
        Update Phase
      </button>
    </div>
  );
};
