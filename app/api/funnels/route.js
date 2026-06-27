import { NextResponse } from 'next/server';
import { listFunnels, saveFunnel } from '@/lib/db';
import { makeFunnel, step, blocks as b } from '@/lib/funnelKit';

export async function GET() {
  return NextResponse.json(listFunnels());
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  // Blank starter funnel.
  const f = makeFunnel({
    name: body.name || 'Untitled funnel',
    slug: (body.name || 'funnel').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 24) + '-' + Math.random().toString(36).slice(2, 6),
    status: 'draft',
    steps: [
      step('Hook', [b.heading('Your headline goes here'), b.text('A short, punchy subline.'), b.button('Start')]),
      step('Capture', [b.heading('Where should we reach you?'), b.form('Your details', [{ key: 'email', label: 'Email', inputType: 'email' }])]),
      step('Thanks', [b.heading('🎉 Thank you!'), b.text('We will be in touch shortly.')]),
    ],
  });
  saveFunnel(f);
  return NextResponse.json(f, { status: 201 });
}
