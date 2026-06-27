import { NextResponse } from 'next/server';
import { listAutomations, saveAutomation, deleteAutomation } from '@/lib/db';

export async function PUT(req, { params }) {
  const { id } = await params;
  const existing = listAutomations().find((a) => a.id === id);
  if (!existing) return NextResponse.json({ error: 'not found' }, { status: 404 });
  const body = await req.json();
  const merged = { ...existing, ...body, id, funnelId: existing.funnelId };
  saveAutomation(merged);
  return NextResponse.json(merged);
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  deleteAutomation(id);
  return NextResponse.json({ ok: true });
}
