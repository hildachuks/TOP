import { NextResponse } from 'next/server';
import { addLead, addEvent, getFunnel, listAutomations, saveAutomation, uid } from '@/lib/db';
import { runAutomations } from '@/lib/automation';

// Public endpoint hit when a visitor submits a funnel form.
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const funnel = getFunnel(body.funnelId);
  if (!funnel) return NextResponse.json({ error: 'funnel not found' }, { status: 404 });

  const lead = addLead({
    id: uid('l'),
    funnelId: body.funnelId,
    data: body.data || {},
    completed: !!body.completed,
    stepReached: body.stepReached || funnel.steps.length,
    createdAt: Date.now(),
  });

  if (body.completed) {
    addEvent({ id: uid('e'), funnelId: body.funnelId, sessionId: body.sessionId || uid('s'), type: 'complete', stepId: funnel.steps.at(-1).id, ts: Date.now() });
  }

  // Fire any matching automations (simulated send — logged to the run history).
  const fired = runAutomations(listAutomations(body.funnelId), lead);
  fired.forEach(saveAutomation);

  return NextResponse.json({ ok: true, leadId: lead.id, automationsFired: fired.length });
}
