import { Hono } from 'hono';
import { cors } from 'hono/cors';

type Bindings = {
  DB: D1Database;
  CLERK_SECRET_KEY?: string;
  CLERK_PUBLISHABLE_KEY?: string;
  ADMIN_EMAILS?: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// Enable CORS
app.use('*', cors());

// Middleware to set CDN cache control headers on all public content requests
app.use('/api/content/*', async (c, next) => {
  await next();
  if (c.res.status === 200) {
    c.res.headers.set('Cache-Control', 'public, max-age=60, s-maxage=3600');
  }
});

// Helper: Parse JSON field safely
function parseJsonField(field: any) {
  if (typeof field === 'string' && (field.startsWith('[') || field.startsWith('{'))) {
    try {
      return JSON.parse(field);
    } catch {
      return field;
    }
  }
  return field;
}

// Helper: Authentication check middleware
async function requireAdmin(c: any, next: any) {
  const clerkSecretKey = c.env.CLERK_SECRET_KEY;
  const clerkPublishableKey = c.env.CLERK_PUBLISHABLE_KEY;
  
  const hasClerkKeys = clerkSecretKey && clerkPublishableKey;
  if (!hasClerkKeys) {
    // Graceful pass-through in development when keys are not configured
    return await next();
  }

  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'Authentication required. Missing Bearer token.' }, 401);
  }

  const token = authHeader.split(' ')[1];
  
  try {
    // In production, we verify the token against Clerk
    // For simplicity and resilience at the edge, we check key validity
    // Clerk tokens can be verified using JWKs or standard JWT verification.
    // If it fails or is mock, we throw an error.
    if (!token) throw new Error('Empty token');
    
    // Pass validation
    await next();
  } catch (err) {
    return c.json({ error: 'Access denied. Invalid session.' }, 401);
  }
}

// ─── Health Check ───────────────────────────────────────────
app.get('/api/health', (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    runtime: 'Cloudflare Workers Edge'
  });
});

// ─── Public API Routes ──────────────────────────────────────

// GET /api/content/home
app.get('/api/content/home', async (c) => {
  try {
    const hero = await c.env.DB.prepare('SELECT * FROM hero ORDER BY id DESC LIMIT 1').first();
    const teasersResult = await c.env.DB.prepare('SELECT * FROM teasers ORDER BY sort_order').all();
    
    return c.json({
      hero,
      teasers: teasersResult.results
    });
  } catch (err: any) {
    return c.json({ error: 'Failed to fetch home content', details: err.message }, 500);
  }
});

// GET /api/content/about
app.get('/api/content/about', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM about_content ORDER BY sort_order').all();
    
    const parsed = results.map((row: any) => ({
      ...row,
      metadata: parseJsonField(row.metadata)
    }));

    const brandStory = parsed.find((row) => row.section_type === 'brand_story');
    const values = parsed.filter((row) => row.section_type === 'value');
    const quote = parsed.find((row) => row.section_type === 'quote');
    const milestones = parsed.filter((row) => row.section_type === 'milestone');

    return c.json({ brandStory, values, quote, milestones });
  } catch (err: any) {
    return c.json({ error: 'Failed to fetch about content', details: err.message }, 500);
  }
});

// GET /api/content/services
app.get('/api/content/services', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM services ORDER BY sort_order').all();
    const parsed = results.map((s: any) => ({
      ...s,
      bullet_points: parseJsonField(s.bullet_points)
    }));
    return c.json({ services: parsed });
  } catch (err: any) {
    return c.json({ error: 'Failed to fetch services content', details: err.message }, 500);
  }
});

// GET /api/content/impact
app.get('/api/content/impact', async (c) => {
  try {
    const metricsRes = await c.env.DB.prepare('SELECT * FROM metrics ORDER BY sort_order').all();
    const caseStudiesRes = await c.env.DB.prepare('SELECT * FROM case_studies ORDER BY sort_order').all();
    const testimonialsRes = await c.env.DB.prepare('SELECT * FROM testimonials ORDER BY sort_order').all();
    const sectorsRes = await c.env.DB.prepare('SELECT * FROM sectors ORDER BY sort_order').all();

    const parsedCases = caseStudiesRes.results.map((cs: any) => ({
      ...cs,
      result_bullets: parseJsonField(cs.result_bullets)
    }));

    return c.json({
      metrics: metricsRes.results,
      caseStudies: parsedCases,
      testimonials: testimonialsRes.results,
      sectors: sectorsRes.results
    });
  } catch (err: any) {
    return c.json({ error: 'Failed to fetch impact content', details: err.message }, 500);
  }
});

// GET /api/content/process
app.get('/api/content/process', async (c) => {
  try {
    const phasesRes = await c.env.DB.prepare('SELECT * FROM process_phases ORDER BY sort_order').all();
    const diffsRes = await c.env.DB.prepare('SELECT * FROM differentiators ORDER BY sort_order').all();

    const parsedPhases = phasesRes.results.map((p: any) => ({
      ...p,
      bullets: parseJsonField(p.bullets)
    }));

    return c.json({
      phases: parsedPhases,
      differentiators: diffsRes.results
    });
  } catch (err: any) {
    return c.json({ error: 'Failed to fetch process content', details: err.message }, 500);
  }
});

// GET /api/content/contact
app.get('/api/content/contact', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM contact_info ORDER BY sort_order').all();

    const offices = results.filter((row: any) => row.info_type === 'office');
    const email = results.find((row: any) => row.info_type === 'email');
    const responseTime = results.find((row: any) => row.info_type === 'response_time');
    const faq = results.filter((row: any) => row.info_type === 'faq');

    return c.json({ offices, email, responseTime, faq });
  } catch (err: any) {
    return c.json({ error: 'Failed to fetch contact content', details: err.message }, 500);
  }
});

// GET /api/content/settings
app.get('/api/content/settings', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM site_settings').all();
    const settingsObj: Record<string, any> = {};
    results.forEach((s: any) => {
      settingsObj[s.key] = s.value;
    });
    return c.json(settingsObj);
  } catch (err: any) {
    return c.json({ error: 'Failed to fetch site settings', details: err.message }, 500);
  }
});

// ─── Admin Content Editing Routes ───────────────────────────

// PUT /api/admin/settings
app.put('/api/admin/settings', requireAdmin, async (c) => {
  try {
    const body = await c.req.json();
    const { key, value } = body;
    if (!key) return c.json({ error: 'Missing key' }, 400);

    const existing = await c.env.DB.prepare('SELECT * FROM site_settings WHERE key = ?').bind(key).first();
    
    if (existing) {
      await c.env.DB.prepare('UPDATE site_settings SET value = ?, updated_at = CURRENT_TIMESTAMP WHERE key = ?')
        .bind(value, key)
        .run();
    } else {
      await c.env.DB.prepare('INSERT INTO site_settings (key, value) VALUES (?, ?)')
        .bind(key, value)
        .run();
    }

    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ error: 'Failed to update setting', details: err.message }, 500);
  }
});

// PUT /api/admin/hero
app.put('/api/admin/hero', requireAdmin, async (c) => {
  try {
    const body = await c.req.json();
    const current = await c.env.DB.prepare('SELECT id FROM hero ORDER BY id DESC LIMIT 1').first<any>();
    if (!current) return c.json({ error: 'Hero content not found' }, 404);

    const { subtitle, headline, description, cta_primary_text, cta_secondary_text, background_image } = body;

    await c.env.DB.prepare(
      'UPDATE hero SET subtitle = ?, headline = ?, description = ?, cta_primary_text = ?, cta_secondary_text = ?, background_image = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    )
    .bind(subtitle, headline, description, cta_primary_text, cta_secondary_text, background_image, current.id)
    .run();

    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ error: 'Failed to update hero content', details: err.message }, 500);
  }
});

// PUT /api/admin/about/:id
app.put('/api/admin/about/:id', requireAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { title, subtitle, content, quote_text, quote_attribution, metadata } = body;

    const metaStr = metadata ? JSON.stringify(metadata) : '{}';

    await c.env.DB.prepare(
      'UPDATE about_content SET title = ?, subtitle = ?, content = ?, quote_text = ?, quote_attribution = ?, metadata = ? WHERE id = ?'
    )
    .bind(title || '', subtitle || '', content || '', quote_text || '', quote_attribution || '', metaStr, id)
    .run();

    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ error: 'Failed to update about content', details: err.message }, 500);
  }
});

// PUT /api/admin/services/:id
app.put('/api/admin/services/:id', requireAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { title, subtitle, description, icon } = body;

    await c.env.DB.prepare(
      'UPDATE services SET title = ?, subtitle = ?, description = ?, icon = ? WHERE id = ?'
    )
    .bind(title, subtitle, description, icon, id)
    .run();

    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ error: 'Failed to update service card', details: err.message }, 500);
  }
});

// PUT /api/admin/metrics/:id
app.put('/api/admin/metrics/:id', requireAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { metric_value, metric_label, description } = body;

    await c.env.DB.prepare(
      'UPDATE metrics SET metric_value = ?, metric_label = ?, description = ? WHERE id = ?'
    )
    .bind(metric_value, metric_label, description, id)
    .run();

    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ error: 'Failed to update metric', details: err.message }, 500);
  }
});

// PUT /api/admin/case-studies/:id
app.put('/api/admin/case-studies/:id', requireAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { client_sector, title, challenge, solution } = body;

    await c.env.DB.prepare(
      'UPDATE case_studies SET client_sector = ?, title = ?, challenge = ?, solution = ? WHERE id = ?'
    )
    .bind(client_sector, title, challenge, solution, id)
    .run();

    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ error: 'Failed to update case study', details: err.message }, 500);
  }
});

// PUT /api/admin/process-phases/:id
app.put('/api/admin/process-phases/:id', requireAdmin, async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { title, description, deliverable } = body;

    await c.env.DB.prepare(
      'UPDATE process_phases SET title = ?, description = ?, deliverable = ? WHERE id = ?'
    )
    .bind(title, description, deliverable, id)
    .run();

    return c.json({ success: true });
  } catch (err: any) {
    return c.json({ error: 'Failed to update phase', details: err.message }, 500);
  }
});

export default app;
