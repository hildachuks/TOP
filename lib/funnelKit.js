// Shared helpers for assembling funnels. Used by both the seed data and the
// AI generator so block shapes stay consistent everywhere.

let counter = 0;
// Deterministic id helper (Math.random is avoided so seeds are reproducible).
export function nid(prefix = 'b') {
  counter += 1;
  return `${prefix}${counter.toString(36)}`;
}

export const blocks = {
  heading: (text) => ({ id: nid('h'), type: 'heading', text }),
  text: (text) => ({ id: nid('t'), type: 'text', text }),
  image: (url, alt = '') => ({ id: nid('i'), type: 'image', url, alt }),
  choice: (question, options, { multi = false } = {}) => ({
    id: nid('c'),
    type: 'choice',
    question,
    multi,
    options: options.map((o) =>
      typeof o === 'string'
        ? { id: nid('o'), label: o, emoji: '', next: null }
        : { id: nid('o'), emoji: '', next: null, ...o }
    ),
  }),
  rating: (question, max = 5) => ({ id: nid('r'), type: 'rating', question, max }),
  form: (label, fields) => ({
    id: nid('f'),
    type: 'form',
    label,
    cta: 'Submit',
    fields: fields.map((f) => ({ key: f.key, label: f.label, inputType: f.inputType || 'text', required: f.required !== false })),
  }),
  testimonial: (quote, author) => ({ id: nid('q'), type: 'testimonial', quote, author }),
  button: (label, next = null) => ({ id: nid('btn'), type: 'button', label, next }),
};

export function step(name, blockList) {
  return { id: nid('step'), name, blocks: blockList };
}

export function makeFunnel({ name, slug, status = 'draft', theme, steps }) {
  const now = Date.now();
  return {
    id: nid('fnl'),
    name,
    slug,
    status,
    theme: theme || { accent: '#6c5ce7', bg: '#0f1020', mode: 'dark', radius: 20 },
    steps,
    createdAt: now,
    updatedAt: now,
  };
}
