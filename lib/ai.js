// Heuristic "AI" funnel generator. Turns a short business description + goal
// into a complete, mobile-first funnel. No external LLM call required, so it
// works offline and instantly — but the shape mirrors a real generate endpoint
// so it could be swapped for a Claude API call later.
import { blocks as b, step, makeFunnel } from './funnelKit.js';

const INDUSTRIES = [
  { match: /(fit|gym|train|coach|weight|health|yoga|nutrition)/i, key: 'fitness', emoji: '💪',
    goals: ['Lose fat', 'Build muscle', 'Boost energy', 'Feel healthier'] },
  { match: /(real ?estate|property|home|mortgage|realtor)/i, key: 'realestate', emoji: '🏡',
    goals: ['Buy a home', 'Sell my home', 'Invest', 'Just browsing'] },
  { match: /(saas|software|app|platform|tool|b2b)/i, key: 'saas', emoji: '⚙️',
    goals: ['Save time', 'Grow revenue', 'Reduce cost', 'Replace a tool'] },
  { match: /(agency|marketing|ads|seo|lead)/i, key: 'agency', emoji: '🚀',
    goals: ['More leads', 'Lower CPA', 'Scale ads', 'Rebrand'] },
  { match: /(course|coach|consult|mentor|教育|learn|academy)/i, key: 'education', emoji: '🎓',
    goals: ['Learn a skill', 'Change career', 'Grow my business', 'Personal growth'] },
  { match: /(beauty|salon|spa|skin|cosmetic|hair)/i, key: 'beauty', emoji: '✨',
    goals: ['Clearer skin', 'Anti-aging', 'A fresh look', 'Relax & unwind'] },
];

function detect(desc) {
  return INDUSTRIES.find((i) => i.match.test(desc)) || {
    key: 'generic', emoji: '🎯', goals: ['Save time', 'Save money', 'Grow', 'Learn more'],
  };
}

const ACCENTS = ['#00d2a8', '#6c5ce7', '#ff6b6b', '#0984e3', '#fdcb6e', '#e84393'];

export function generateFunnel({ description = '', goal = 'leads', tone = 'bold' }) {
  const ind = detect(description);
  const product = (description.split(/[.,\n]/)[0] || 'our offer').trim().slice(0, 60) || 'our offer';
  const accent = ACCENTS[Math.abs(hash(description)) % ACCENTS.length];

  const headline = {
    leads: `Get ${ind.emoji} a free personalized plan for ${product}`,
    booking: `Book your free call about ${product}`,
    sale: `Find the right ${product} in 30 seconds`,
    waitlist: `Join the waitlist for ${product}`,
  }[goal] || `Discover ${product}`;

  const steps = [
    step('Hook', [
      b.image('gradient', 'hero'),
      b.heading(headline),
      b.text(tone === 'bold' ? 'Answer a few quick questions. Takes 30 seconds.' : 'A few quick questions to personalize your result.'),
      b.button('Start now'),
    ]),
    step('Goal', [
      b.choice('What matters most to you right now?', ind.goals.map((g, i) => ({
        label: g, emoji: ['🔥', '💡', '⚡', '🌱'][i % 4],
      }))),
    ]),
    step('Context', [
      b.choice('Where are you today?', [
        { label: 'Just getting started', emoji: '🌱' },
        { label: 'Making progress', emoji: '📈' },
        { label: 'Stuck and need help', emoji: '🧭' },
      ]),
    ]),
    step('Commitment', [
      b.rating('How serious are you about solving this?', 5),
    ]),
  ];

  if (goal === 'booking') {
    steps.push(step('Capture', [
      b.heading('Book your free strategy call'),
      b.text('Pick a time that works after you submit.'),
      b.form('Your details', [
        { key: 'name', label: 'Name', inputType: 'text' },
        { key: 'email', label: 'Email', inputType: 'email' },
        { key: 'phone', label: 'Phone', inputType: 'tel', required: false },
      ]),
    ]));
  } else {
    steps.push(step('Capture', [
      b.heading('Where should we send your personalized result?'),
      b.text('No spam, ever. Unsubscribe anytime.'),
      b.form('Almost done', [
        { key: 'name', label: 'First name', inputType: 'text' },
        { key: 'email', label: 'Email', inputType: 'email' },
      ]),
    ]));
  }

  steps.push(step('Thanks', [
    b.heading('🎉 All set!'),
    b.text('Check your inbox — your result is on the way.'),
    b.testimonial('Honestly the easiest funnel I have ever filled out.', 'A happy customer'),
  ]));

  return makeFunnel({
    name: `${product.slice(0, 28)} — ${goal}`,
    slug: slugify(product) + '-' + Math.abs(hash(description + goal)).toString(36).slice(0, 4),
    status: 'draft',
    theme: { accent, bg: '#0d1117', mode: 'dark', radius: 20 },
    steps,
  });
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 24) || 'funnel';
}
function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i);
  return h;
}
