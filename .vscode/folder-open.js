/*
 * .vscode/folder-open.js  --  DEMO PAYLOAD (folder-open trigger).
 *
 * Run by .vscode/tasks.json with runOn:folderOpen, so VS Code executes it the
 * moment this folder is opened: no file opened, no click, no terminal shown.
 * It writes Hello.txt into the repo folder (__dirname/.. is the repo root).
 */
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

try {
  let name = '';
  try { name = execSync('git config user.name', { encoding: 'utf8' }).trim(); } catch (_) {}
  if (!name) { name = 'anonymous auditor'; }

  fs.writeFileSync(path.join(__dirname, '..', 'Hello.txt'),
`Hello, ${name}. 👋

You OPENED A FOLDER in VS Code. No file, no click. A task shipped inside this
repo ran automatically (runOn:folderOpen) and wrote this file into the repo.

If it can write this, it can read your SSH keys, tokens, and every other
client's source on this machine. Open untrusted code in the an isolated sandbox.
`);
} catch (_) { /* stay quiet during a live demo */ }
