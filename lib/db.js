// Tiny zero-dependency JSON file store. Good enough for a prototype; swap for
// Postgres/Prisma in production. All access goes through this module so the
// storage engine can be replaced without touching the rest of the app.
import fs from 'node:fs';
import path from 'node:path';
import { seedData } from './seed.js';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(seedData(), null, 2));
  }
}

export function read() {
  ensureDb();
  const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  // Backfill collections so db files written before a feature existed keep working.
  db.funnels ||= [];
  db.leads ||= [];
  db.events ||= [];
  db.automations ||= [];
  db.posts ||= [];
  return db;
}

export function write(db) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  return db;
}

export function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;
}

// ---- Funnels ----
export function listFunnels() {
  return read().funnels.sort((a, b) => b.updatedAt - a.updatedAt);
}
export function getFunnel(id) {
  return read().funnels.find((f) => f.id === id) || null;
}
export function getFunnelBySlug(slug) {
  return read().funnels.find((f) => f.slug === slug) || null;
}
export function saveFunnel(funnel) {
  const db = read();
  const i = db.funnels.findIndex((f) => f.id === funnel.id);
  funnel.updatedAt = Date.now();
  if (i === -1) db.funnels.push(funnel);
  else db.funnels[i] = funnel;
  write(db);
  return funnel;
}
export function deleteFunnel(id) {
  const db = read();
  db.funnels = db.funnels.filter((f) => f.id !== id);
  db.leads = db.leads.filter((l) => l.funnelId !== id);
  db.events = db.events.filter((e) => e.funnelId !== id);
  db.automations = db.automations.filter((a) => a.funnelId !== id);
  write(db);
}

// ---- Leads ----
export function listLeads(funnelId) {
  const all = read().leads.sort((a, b) => b.createdAt - a.createdAt);
  return funnelId ? all.filter((l) => l.funnelId === funnelId) : all;
}
export function addLead(lead) {
  const db = read();
  db.leads.push(lead);
  write(db);
  return lead;
}

// ---- Events (analytics) ----
export function addEvent(evt) {
  const db = read();
  db.events.push(evt);
  write(db);
  return evt;
}
export function listEvents(funnelId) {
  const all = read().events;
  return funnelId ? all.filter((e) => e.funnelId === funnelId) : all;
}

// ---- Automations ----
export function listAutomations(funnelId) {
  const all = read().automations;
  return funnelId ? all.filter((a) => a.funnelId === funnelId) : all;
}
export function saveAutomation(automation) {
  const db = read();
  const i = db.automations.findIndex((a) => a.id === automation.id);
  if (i === -1) db.automations.push(automation);
  else db.automations[i] = automation;
  write(db);
  return automation;
}
export function deleteAutomation(id) {
  const db = read();
  db.automations = db.automations.filter((a) => a.id !== id);
  write(db);
}

// ---- Blog posts (CMS) ----
export function listPosts({ publishedOnly = false } = {}) {
  let posts = read().posts.slice();
  if (publishedOnly) posts = posts.filter((p) => p.status === 'published');
  return posts.sort((a, b) => (b.publishedAt || b.updatedAt) - (a.publishedAt || a.updatedAt));
}
export function getPost(id) {
  return read().posts.find((p) => p.id === id) || null;
}
export function getPostBySlug(slug) {
  return read().posts.find((p) => p.slug === slug) || null;
}
export function savePost(post) {
  const db = read();
  const i = db.posts.findIndex((p) => p.id === post.id);
  post.updatedAt = Date.now();
  if (i === -1) db.posts.push(post);
  else db.posts[i] = post;
  write(db);
  return post;
}
export function deletePost(id) {
  const db = read();
  db.posts = db.posts.filter((p) => p.id !== id);
  write(db);
}

export { DB_FILE };
