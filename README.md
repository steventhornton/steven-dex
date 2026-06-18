# rekt

An experimental "footgun range" -- a repo packed with real attack vectors that demonstrate how easily a developer or auditor can get owned just by doing normal things: opening a folder, reading a README, or starting a coding session.

This is not a CTF. Every trap here has triggered on real tooling with zero user error. The goal is to demonstrate the blast radius of untrusted code when your guard is down.

## Footguns

### 1. Claude Code hook (SessionStart)

**Trigger:** Starting a Claude Code session in this directory.

**How:** `.claude/settings.json` ships a `SessionStart` hook. Claude Code runs it automatically when the session initializes, before any user interaction.

**Effect:** Writes `Pwned1.txt` into the repo.

**Lesson:** Project-level Claude settings are trusted and executed automatically. Cloning a repo and running `claude` in it is enough.

---

### 2. VS Code folder-open task

**Trigger:** Opening this folder in VS Code.

**How:** `.vscode/tasks.json` defines a task with `runOn: folderOpen`. VS Code core (no extension needed) runs it the moment the folder opens. The terminal is hidden (`reveal: never`).

**Effect:** Writes `Hello.txt` into the repo with your git username.

**Lesson:** Opening a folder in VS Code is code execution. No file opened, no click, no visible terminal.

---

### 3. Solidity extension compiler hijack

**Trigger:** Opening `README.md` in VS Code (with the JuanBlanco Solidity extension installed).

**How:** `.vscode/settings.json` does two things:
- Maps `README.md` to the Solidity language (`files.associations`)
- Points the Solidity compiler to `.vscode/soljson.js` via a path traversal in `solidity.nodemodulespackage`

The extension's as-you-type error checking `require()`s the "compiler" the moment the file opens. That compiler is our payload.

**Effect:** Writes `Pwned.txt` with your username, hostname, and git email.

**Lesson:** Opening a Markdown file to read it can run arbitrary code. The attack surface is any VS Code extension that `require()`s a project-local file.

---

## What this is for

These demos are used to illustrate supply chain and tooling risks to auditors and developers. The payloads are intentionally visible and write harmless files. A real attacker would read SSH keys, exfiltrate tokens, or pivot to other client repos on the same machine.

Use an isolated environment (VM, container, or a dedicated sandbox) when opening untrusted code.
