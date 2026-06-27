import { NextResponse } from 'next/server';
import { listLeads } from '@/lib/db';

export async function GET(_req, { params }) {
  const { id } = await params;
  return NextResponse.json(listLeads(id));
}
