import { NextResponse } from 'next/server';
import { listPosts, savePost, getPostBySlug, uid } from '@/lib/db';

export async function GET(req) {
  const publishedOnly = new URL(req.url).searchParams.get('published') === '1';
  return NextResponse.json(listPosts({ publishedOnly }));
}

function slugify(s) {
  return (s || 'post').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60) || 'post';
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const title = body.title || 'Untitled post';
  let slug = slugify(body.slug || title);
  if (getPostBySlug(slug)) slug = `${slug}-${Math.random().toString(36).slice(2, 6)}`;

  const post = {
    id: uid('post'),
    title,
    slug,
    excerpt: body.excerpt || '',
    coverColor: body.coverColor || '#6c5ce7',
    tags: body.tags || [],
    author: body.author || 'The Prism Team',
    status: 'draft',
    body: body.body || '## New post\n\nStart writing…',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    publishedAt: null,
  };
  savePost(post);
  return NextResponse.json(post, { status: 201 });
}
