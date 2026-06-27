import { NextResponse } from 'next/server';
import { getPost, savePost, deletePost, getPostBySlug } from '@/lib/db';

export async function GET(_req, { params }) {
  const { id } = await params;
  const p = getPost(id);
  if (!p) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(p);
}

export async function PUT(req, { params }) {
  const { id } = await params;
  const existing = getPost(id);
  if (!existing) return NextResponse.json({ error: 'not found' }, { status: 404 });
  const body = await req.json();

  // Keep slug unique if it changed.
  let slug = existing.slug;
  if (body.slug && body.slug !== existing.slug) {
    const clash = getPostBySlug(body.slug);
    slug = clash && clash.id !== id ? `${body.slug}-${Math.random().toString(36).slice(2, 6)}` : body.slug;
  }

  const wasPublished = existing.status === 'published';
  const nowPublished = body.status === 'published';
  const merged = {
    ...existing,
    ...body,
    id,
    slug,
    createdAt: existing.createdAt,
    publishedAt: nowPublished ? (wasPublished ? existing.publishedAt : Date.now()) : null,
  };
  savePost(merged);
  return NextResponse.json(merged);
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  deletePost(id);
  return NextResponse.json({ ok: true });
}
