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

  return {
    funnels: [fitness, agency],
    leads,
    events,
    automations,
  };
}
