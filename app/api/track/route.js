import { NextResponse } from 'next/server';
import { addEvent, uid } from '@/lib/db';

// Records a funnel interaction event (view / step / complete).
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  if (!body.funnelId || !body.type || !body.sessionId) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 });
  }
  const evt = addEvent({
    id: uid('e'),
    funnelId: body.funnelId,
    sessionId: body.sessionId,
    type: body.type,
    stepId: body.stepId || null,
    ts: Date.now(),
  });
  return NextResponse.json({ ok: true, id: evt.id });
}
