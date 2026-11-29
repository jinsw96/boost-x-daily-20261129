// Entry for make.fun's boost-posts bounty.
// The entry is the posts, not the code: X posts of mine, each one a reply to a
// different post of make.fun's pool, carrying make.fun and my play code. This
// program only hands the gate the list of those posts' addresses.
//
// It reads POSTS.json from the bot directory, checks that every entry is one of
// my own x.com status links, and writes the cleaned list to the output directory
// as POSTS.json. Standard library only, no network, no clock.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const STATUS = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{1,25})\/?$/;

function die(message: string): never {
  console.error(message);
  process.exit(1);
}

// Read and parse the list of posts.
let raw: string;
try {
  raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
} catch (err) {
  die(`POSTS.json is unreadable in ${botDir}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  die(`POSTS.json is not JSON: ${(err as Error).message}`);
}

const list = (parsed as { posts?: unknown })?.posts;
if (!Array.isArray(list) || list.length < 1 || list.length > 4) {
  die('POSTS.json needs a "posts" array of 1 to 4 addresses.');
}

// Normalise each address and keep the checks the gate would make anyway.
const handles = new Set<string>();
const ids = new Set<string>();
const posts: string[] = [];

for (const item of list) {
  if (typeof item !== 'string') die('every item of posts must be a string address');
  const match = STATUS.exec(item.trim());
  if (!match) die(`not one of my status addresses: ${item}`);
  const [, handle, id] = match;
  handles.add(handle.toLowerCase());
  if (ids.has(id)) die(`the same post is listed twice: ${id}`);
  ids.add(id);
  posts.push(`https://x.com/${handle}/status/${id}`);
}

if (handles.size !== 1) {
  die(`all posts must come from one X account, found ${[...handles].sort().join(', ')}`);
}

const payload = `${JSON.stringify({ posts }, null, 2)}\n`;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POSTS.json'), payload, 'utf8');

console.log(`handed in ${posts.length} post(s) from @${[...handles][0]}`);
for (const p of posts) console.log(`  ${p}`);
console.log(`written to ${join(outDir, 'POSTS.json')}`);
