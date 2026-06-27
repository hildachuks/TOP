import { NextResponse } from 'next/server';
import { getFunnel, listEvents } from '@/lib/db';
import { computeAnalytics } from '@/lib/analytics';

export async function GET(_req, { params }) {
  const { id } = await params;
  const f = getFunnel(id);
  if (!f) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(computeAnalytics(f, listEvents(id)));
}
