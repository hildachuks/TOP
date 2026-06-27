import { NextResponse } from 'next/server';
import { listAutomations, saveAutomation, uid } from '@/lib/db';

export async function GET(_req, { params }) {
  const { id } = await params;
  return NextResponse.json(listAutomations(id));
}

export async function POST(req, { params }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const auto = {
    id: uid('auto'),
    funnelId: id,
    name: body.name || 'New automation',
    trigger: body.trigger || 'lead_created',
    enabled: body.enabled !== false,
    actions: body.actions || [
      { type: 'email', subject: 'Thanks for your interest!', body: 'Hi {{name}}, thanks for reaching out.' },
    ],
    runs: [],
  };
  saveAutomation(auto);
  return NextResponse.json(auto, { status: 201 });
}
