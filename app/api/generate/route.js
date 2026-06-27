import { NextResponse } from 'next/server';
import { generateFunnel } from '@/lib/ai';
import { saveFunnel } from '@/lib/db';

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const funnel = generateFunnel({
    description: body.description || '',
    goal: body.goal || 'leads',
    tone: body.tone || 'bold',
  });
  if (body.save) saveFunnel(funnel);
  return NextResponse.json(funnel, { status: body.save ? 201 : 200 });
}
