#!/usr/bin/env node
// Validate scripts/ref.mjs syntax & CLI help, SKILL.md frontmatter, and local Markdown links.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

function checkSyntax(relPath) {
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, relPath)], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`Syntax check failed for ${relPath}: ${err.stderr?.toString() || err.message}`);
  }
}

function checkCliHelp() {
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'scripts/ref.mjs'), 'help'], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`CLI help failed: ${err.stderr?.toString() || err.message}`);
  }
}

function checkFrontmatter(relPath) {
  const text = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) {
    errors.push(`Missing YAML frontmatter in ${relPath}`);
    return;
  }
  if (!/^name:\s*ai-gallery\s*$/m.test(m[1])) {
    errors.push(`${relPath} frontmatter must declare name: ai-gallery`);
  }
  if (!/^description:\s*.+/m.test(m[1])) {
    errors.push(`${relPath} frontmatter must declare a non-empty description`);
  }
}

function checkLinks(relPath) {
  const abs = path.join(ROOT, relPath);
  const text = fs.readFileSync(abs, 'utf8');
  for (const match of text.matchAll(/!?\[[^\]]*\]\(([^)\s]+)\)/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const filePart = target.split('#')[0];
    if (!filePart) continue;
    const resolved = path.resolve(path.dirname(abs), filePart);
    if (!fs.existsSync(resolved)) {
      errors.push(`Broken link in ${relPath}: ${target}`);
    }
  }
}

checkSyntax('scripts/ref.mjs');
checkSyntax('scripts/lint.mjs');
checkCliHelp();
checkFrontmatter('SKILL.md');
checkLinks('README.md');
checkLinks('SKILL.md');

if (errors.length > 0) {
  for (const err of errors) console.error(`ERROR: ${err}`);
  process.exit(1);
}

console.log('OK: scripts/ref.mjs syntax & help, SKILL.md frontmatter, and local links verified.');
