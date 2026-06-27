// Client-side block factory + palette metadata for the builder.
let n = 0;
const cid = (p) => `${p}_${(Date.now() % 100000).toString(36)}${(n++).toString(36)}`;

export const PALETTE = [
  { type: 'heading', label: 'Heading', icon: 'H' },
  { type: 'text', label: 'Text', icon: '¶' },
  { type: 'image', label: 'Image', icon: '▣' },
  { type: 'choice', label: 'Choice / Quiz', icon: '☰' },
  { type: 'rating', label: 'Rating', icon: '★' },
  { type: 'form', label: 'Form / Capture', icon: '✉' },
  { type: 'testimonial', label: 'Testimonial', icon: '❝' },
  { type: 'button', label: 'Button', icon: '▭' },
];

export function newBlock(type) {
  switch (type) {
    case 'heading': return { id: cid('h'), type, text: 'New heading' };
    case 'text': return { id: cid('t'), type, text: 'Some descriptive text.' };
    case 'image': return { id: cid('i'), type, url: 'gradient', alt: '' };
    case 'choice': return { id: cid('c'), type, question: 'Your question?', multi: false, options: [
      { id: cid('o'), label: 'Option A', emoji: '🅰️', next: null },
      { id: cid('o'), label: 'Option B', emoji: '🅱️', next: null },
    ] };
    case 'rating': return { id: cid('r'), type, question: 'How would you rate this?', max: 5 };
    case 'form': return { id: cid('f'), type, label: 'Your details', cta: 'Submit', fields: [
      { key: 'email', label: 'Email', inputType: 'email', required: true },
    ] };
    case 'testimonial': return { id: cid('q'), type, quote: 'This changed everything for me.', author: 'Happy customer' };
    case 'button': return { id: cid('btn'), type, label: 'Continue', next: null };
    default: return { id: cid('x'), type: 'text', text: '' };
  }
}

export function newStep(name = 'New step') {
  return { id: cid('step'), name, blocks: [{ id: cid('h'), type: 'heading', text: 'New step' }] };
}

export function newOption() {
  return { id: cid('o'), label: 'New option', emoji: '', next: null };
}
export function newField() {
  return { key: 'field' + (n++), label: 'New field', inputType: 'text', required: true };
}
