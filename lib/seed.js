// Initial demo content so the app is useful the moment it boots.
import { blocks as b, step, makeFunnel } from './funnelKit.js';

export function seedData() {
  const fitness = makeFunnel({
    name: 'Fitness Coaching — Free Plan',
    slug: 'fit-coach',
    status: 'live',
    theme: { accent: '#00d2a8', bg: '#0d1117', mode: 'dark', radius: 22 },
    steps: [
      step('Hook', [
        b.image('gradient', 'hero'),
        b.heading('Get a free 7-day training plan built for your body'),
        b.text('Answer 4 quick questions. Takes 30 seconds.'),
        b.button('Start now'),
      ]),
      step('Goal', [
        b.choice('What is your #1 goal?', [
          { label: 'Lose fat', emoji: '🔥' },
          { label: 'Build muscle', emoji: '💪' },
          { label: 'Get fitter', emoji: '🏃' },
          { label: 'Feel healthier', emoji: '🥗' },
        ]),
      ]),
      step('Experience', [
        b.choice('How experienced are you?', [
          { label: 'Just starting', emoji: '🌱' },
          { label: 'Some experience', emoji: '⚡' },
          { label: 'Advanced', emoji: '🏆' },
        ]),
      ]),
      step('Commitment', [
        b.rating('How committed are you, honestly?', 5),
      ]),
      step('Capture', [
        b.heading('Where should we send your plan?'),
        b.text('No spam. Unsubscribe anytime.'),
        b.form('Your details', [
          { key: 'name', label: 'First name', inputType: 'text' },
          { key: 'email', label: 'Email', inputType: 'email' },
        ]),
      ]),
      step('Thanks', [
        b.heading('🎉 Your plan is on the way!'),
        b.text('Check your inbox in the next few minutes.'),
        b.testimonial('I lost 6kg in 8 weeks following this.', 'Sarah K.'),
      ]),
    ],
  });

  const agency = makeFunnel({
    name: 'Agency Lead Qualifier',
    slug: 'agency-leads',
    status: 'live',
    theme: { accent: '#6c5ce7', bg: '#14122b', mode: 'dark', radius: 18 },
    steps: [
      step('Hook', [
        b.heading('Scale your ads without scaling your headcount'),
        b.text('See if we are a fit in 4 questions.'),
        b.button('Check eligibility'),
      ]),
      step('Budget', [
        b.choice('Monthly ad budget?', [
          { label: 'Under €2k', emoji: '🌱' },
          { label: '€2k–€10k', emoji: '📈' },
          { label: '€10k+', emoji: '🚀' },
        ]),
      ]),
      step('Capture', [
        b.heading('Book your strategy call'),
        b.form('Tell us about you', [
          { key: 'name', label: 'Name', inputType: 'text' },
          { key: 'email', label: 'Work email', inputType: 'email' },
          { key: 'company', label: 'Company', inputType: 'text', required: false },
        ]),
      ]),
      step('Thanks', [
        b.heading('Booked! 🎯'),
        b.text('We will reach out within 24 hours.'),
      ]),
    ],
  });

  const now = Date.now();
  // A little fake analytics + leads so dashboards aren't empty.
  const events = [];
  const leads = [];
  function simulate(funnel, sessions, completionRate) {
    for (let s = 0; s < sessions; s++) {
      const sid = `seed_${funnel.id}_${s}`;
      const ts = now - Math.floor((s / sessions) * 1000 * 60 * 60 * 24 * 14);
      events.push({ id: `e${events.length}`, funnelId: funnel.id, sessionId: sid, type: 'view', stepId: funnel.steps[0].id, ts });
      const depth = Math.min(funnel.steps.length, 1 + Math.floor(((s * 7) % 10) / 10 * funnel.steps.length) + 1);
      for (let st = 0; st < depth; st++) {
        events.push({ id: `e${events.length}`, funnelId: funnel.id, sessionId: sid, type: 'step', stepId: funnel.steps[st].id, ts: ts + st * 1000 });
      }
      const completed = (s % Math.round(1 / completionRate)) === 0;
      if (completed) {
        events.push({ id: `e${events.length}`, funnelId: funnel.id, sessionId: sid, type: 'complete', stepId: funnel.steps.at(-1).id, ts: ts + 9000 });
        leads.push({
          id: `l${leads.length}`,
          funnelId: funnel.id,
          data: { name: ['Alex', 'Jordan', 'Sam', 'Mia', 'Noah'][s % 5], email: `lead${s}@example.com` },
          completed: true,
          stepReached: funnel.steps.length,
          createdAt: ts + 9000,
        });
      }
    }
  }
  simulate(fitness, 120, 0.34);
  simulate(agency, 60, 0.22);

  const automations = [
    {
      id: 'auto_welcome',
      funnelId: fitness.id,
      name: 'Welcome + nurture sequence',
      trigger: 'lead_created',
      enabled: true,
      actions: [
        { type: 'email', subject: 'Your 7-day plan is here 🎯', body: 'Hi {{name}}, here is your plan. Day 1 starts now!' },
        { type: 'wait', minutes: 1440 },
        { type: 'email', subject: 'How was day 1?', body: 'Reply and let me know how it went, {{name}}.' },
        { type: 'webhook', url: 'https://example.com/crm/sync' },
      ],
    },
  ];

  const posts = [
    {
      id: 'post_mobile_funnels',
      title: 'Why mobile funnels convert 2–3× better than landing pages',
      slug: 'why-mobile-funnels-convert',
      excerpt: 'Most of your paid traffic is on a phone. Static landing pages waste it. Here is what interactive, mobile-first funnels do differently.',
      coverColor: '#6c5ce7',
      tags: ['funnels', 'conversion'],
      author: 'The Prism Team',
      status: 'published',
      body: `## The phone is the funnel\n\nMore than **80% of paid social traffic** is on a mobile device. Yet most brands still send that traffic to a desktop-era landing page: one long scroll, a wall of text, and a form at the bottom.\n\nInteractive funnels flip the script.\n\n### What changes\n\n- **One question per screen.** Lower cognitive load, higher completion.\n- **Progressive forms.** Ask for the email *after* the visitor is invested.\n- **Micro-commitments.** Each tap increases the odds of the next one.\n\n> A funnel that feels like a conversation outperforms a page that feels like paperwork.\n\n### A simple structure that works\n\n1. **Hook** — a bold promise + a single CTA\n2. **Qualify** — 2–4 quick choice questions\n3. **Commit** — a rating or a "how serious are you?" step\n4. **Capture** — name + email, framed as "where do we send your result?"\n5. **Thanks** — set expectations and hand off to automation\n\nBuild this in Prism in about ten minutes, publish, and watch the per-step drop-off in analytics.`,
      createdAt: now - 1000 * 60 * 60 * 24 * 9,
      updatedAt: now - 1000 * 60 * 60 * 24 * 9,
      publishedAt: now - 1000 * 60 * 60 * 24 * 9,
    },
    {
      id: 'post_automation',
      title: 'Stop letting leads go cold: automate the first 24 hours',
      slug: 'automate-first-24-hours',
      excerpt: 'The fastest follow-up wins. Here is the simple email + webhook sequence we ship on every Prism plan — and why gating it is a mistake.',
      coverColor: '#00d2a8',
      tags: ['automation', 'email'],
      author: 'The Prism Team',
      status: 'published',
      body: `## Speed beats polish\n\nA lead who fills out your funnel is *never warmer* than the moment they hit submit. Wait a day and conversion craters.\n\nThat is why automation should not be a top-tier upsell. In Prism it runs on **every plan**.\n\n### The 24-hour sequence\n\n- **Instant:** a welcome email that delivers what you promised\n- **Wait 1 day**\n- **Follow-up:** a single question — "what's holding you back?"\n- **Webhook:** push the contact into your CRM in real time\n\n\`\`\`\nLead created\n  -> Email: "Your plan is here {{name}}"\n  -> Wait 1440 minutes\n  -> Email: "How was day 1?"\n  -> Webhook: POST /crm/sync\n\`\`\`\n\nSet it once on the **Automations** tab and every new lead is handled before they've cooled off.`,
      createdAt: now - 1000 * 60 * 60 * 24 * 3,
      updatedAt: now - 1000 * 60 * 60 * 24 * 3,
      publishedAt: now - 1000 * 60 * 60 * 24 * 3,
    },
    {
      id: 'post_draft',
      title: 'A/B testing funnels: what to test first (draft)',
      slug: 'ab-testing-funnels',
      excerpt: 'A work-in-progress guide to high-leverage funnel experiments.',
      coverColor: '#ff6b6b',
      tags: ['testing'],
      author: 'The Prism Team',
      status: 'draft',
      body: `## Start with the hook\n\nYour first screen decides whether the rest of the funnel ever gets seen. Test the **headline** before anything else.\n\n_This post is still a draft — published from the CMS once finished._`,
      createdAt: now - 1000 * 60 * 60 * 24,
      updatedAt: now - 1000 * 60 * 60 * 24,
      publishedAt: null,
    },
  ];

  return {
    funnels: [fitness, agency],
    leads,
    events,
    automations,
    posts,
  };
}
