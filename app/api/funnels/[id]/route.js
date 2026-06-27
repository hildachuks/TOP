import { NextResponse } from 'next/server';
import { getFunnel, saveFunnel, deleteFunnel } from '@/lib/db';

export async function GET(_req, { params }) {
  const { id } = await params;
  const f = getFunnel(id);
  if (!f) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(f);
}

export async function PUT(req, { params }) {
  const { id } = await params;
  const existing = getFunnel(id);
  if (!existing) return NextResponse.json({ error: 'not found' }, { status: 404 });
  const body = await req.json();
  const merged = { ...existing, ...body, id, createdAt: existing.createdAt };
  saveFunnel(merged);
  return NextResponse.json(merged);
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  deleteFunnel(id);
  return NextResponse.json({ ok: true });
}
