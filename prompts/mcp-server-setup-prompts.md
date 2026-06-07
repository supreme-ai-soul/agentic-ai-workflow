# MCP Server Setup Prompts

Quick-reference prompts for setting up MCP servers in new projects.

---

## 0. Prerequisites — Node.js, npm, Playwright & Playwright Test MCP

> Use this **before** any MCP setup. Installs all required dependencies with confirmation at each step.

```
Help me install the prerequisites for this project step by step.
Ask for my confirmation before running each installation step.
Do NOT proceed to the next step until I explicitly say "yes" or "proceed".

Follow this exact order:

---

STEP 1 — Check if Node.js is already installed
  Run: node --version
  - If installed: show the version and ask "Node.js <version> is already installed.
    Do you want to skip to Step 2, or reinstall the latest LTS version?"
  - If not installed: say "Node.js is not installed." then ask
    "Shall I install Node.js LTS now? (yes / no)"
  Wait for confirmation before continuing.

---

STEP 2 — Check if npm is already installed
  Run: npm --version
  - If installed: show the version and ask "npm <version> is already installed.
    Proceed to Step 3? (yes / no)"
  - If not installed: say "npm is not installed. It is bundled with Node.js."
    Ask "Shall I attempt to repair the Node.js installation to restore npm? (yes / no)"
  Wait for confirmation before continuing.

---

STEP 3 — Check if Playwright is already installed
  Run: npx playwright --version
  - If installed: show the version and ask "Playwright <version> is already installed.
    Do you want to skip installation and only install browsers, or skip entirely? (install-browsers / skip)"
  - If not installed: say "Playwright is not installed." then ask
    "Shall I install Playwright now? This will run: npm init playwright@latest (yes / no)"
  Wait for confirmation before continuing.

---

STEP 4 — Install Playwright browsers
  Say "Playwright browsers need to be installed for tests to run."
  Ask "Shall I install all browsers (Chromium, Firefox, WebKit) with dependencies?
  This will run: npx playwright install --with-deps (yes / no)"
  Wait for confirmation before continuing.

---

STEP 5 — Check if Playwright Test MCP server is available
  Run: npx playwright run-test-mcp-server --help
  - If it responds: say "Playwright Test MCP server is available and ready."
    Ask "Proceed to configure .vscode/mcp.json? (yes / no)"
  - If it fails: say "Playwright Test MCP server could not be found."
    Ask "Shall I install @playwright/mcp globally? This will run:
    npm install -g @playwright/mcp (yes / no)"
  Wait for confirmation before continuing.

---

After all steps are confirmed and complete, print a summary showing:
- Node.js version installed
- npm version installed
- Playwright version installed
- Browsers installed
- Playwright Test MCP server status

Then ask: "All prerequisites are ready. Shall I now set up .vscode/mcp.json? (yes / no)"
```

---

## 1. Universal Prompt — Any VS Code Project

> Use this for **any project** regardless of AI tool (Copilot, Cursor, Claude Code, etc.)

```
Add MCP server support to this VS Code project.

Create `.vscode/mcp.json` with the following content:

{
  "servers": {
    "playwright-test": {
      "type": "stdio",
      "command": "npx",
      "args": ["playwright", "run-test-mcp-server"]
    },
    "github-mcp": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "<YOUR_GITHUB_PAT>"
      }
    }
  },
  "inputs": [
    {
      "id": "githubToken",
      "type": "promptString",
      "description": "GitHub Personal Access Token",
      "password": true
    }
  ]
}

Prerequisites:
- Node.js + npm must be installed
- Replace <YOUR_GITHUB_PAT> with a GitHub token that has repo + read:org scopes
- Run `npx playwright install` if Playwright is not already set up
```

---

## 2. Claude Code Projects Only

> Use this **only** when the project uses Claude Code as the AI assistant.

```
Add Claude Code MCP configuration to this project.

Create or update `.claude/settings.json` for project-level permissions.

Then connect the following integrations from:
claude.ai > Settings > Integrations

Cloud MCP Integrations to enable:
- Hugging Face
- Canva
- Gmail
- Google Calendar
- Google Drive
- Google Compute Engine
- Make (formerly Integromat)
- Uber
- Udemy Business
- CourtListener
- MoSPI
```

---

## 3. Full Setup — Claude Code + VS Code Project

> Use this when the project uses **both** Claude Code and VS Code with MCP support.

```
Set up MCP servers for this project. It uses Claude Code and VS Code.

Step 1 — Create `.vscode/mcp.json`:

{
  "servers": {
    "playwright-test": {
      "type": "stdio",
      "command": "npx",
      "args": ["playwright", "run-test-mcp-server"]
    },
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    },
    "github-mcp": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "<YOUR_GITHUB_PAT>"
      }
    }
  },
  "inputs": [
    {
      "id": "githubToken",
      "type": "promptString",
      "description": "GitHub Personal Access Token",
      "password": true
    }
  ]
}

Step 2 — Connect cloud integrations on claude.ai > Settings > Integrations:
- Hugging Face
- Canva
- Gmail, Google Calendar, Google Drive, Google Compute Engine
- Make, Uber, Udemy Business, CourtListener, MoSPI

Step 3 — Prerequisites:
- Node.js + npm installed
- Replace <YOUR_GITHUB_PAT> with a token scoped to repo + read:org
- Run `npx playwright install` if Playwright is not set up
```

---

## Reference

### MCP Server Summary

| Server | Type | Purpose | Config File |
|---|---|---|---|
| `playwright-test` | stdio / local | Run Playwright tests via MCP | `.vscode/mcp.json` |
| `github` | HTTP (Copilot) | GitHub Copilot MCP endpoint | `.vscode/mcp.json` |
| `github-mcp` | stdio / local | GitHub API — issues, PRs, repos | `.vscode/mcp.json` |
| Hugging Face | Cloud (claude.ai) | HF Hub — models, datasets, papers | claude.ai Integrations |
| Canva | Cloud (claude.ai) | Design creation and editing | claude.ai Integrations |
| Gmail | Cloud (claude.ai) | Email read/send | claude.ai Integrations |
| Google Calendar | Cloud (claude.ai) | Calendar events | claude.ai Integrations |
| Google Drive | Cloud (claude.ai) | File access | claude.ai Integrations |
| Google Compute Engine | Cloud (claude.ai) | GCP VM management | claude.ai Integrations |
| Make | Cloud (claude.ai) | Workflow automation | claude.ai Integrations |
| Uber | Cloud (claude.ai) | Ride estimates | claude.ai Integrations |
| Udemy Business | Cloud (claude.ai) | Learning content | claude.ai Integrations |
| CourtListener | Cloud (claude.ai) | Legal case data | claude.ai Integrations |
| MoSPI | Cloud (claude.ai) | Indian government statistics | claude.ai Integrations |

### Which Config File Does What?

| Config File | Works With | When to Use |
|---|---|---|
| `.vscode/mcp.json` | Copilot, Cursor, Claude Code, any MCP-aware VS Code extension | Every project — tool-agnostic |
| `.claude/settings.json` | Claude Code only | Claude Code projects only |
| claude.ai Integrations | claude.ai web / desktop app | Per-account, not per-project |

### GitHub PAT Scopes Required

| Server | Required Scopes |
|---|---|
| `github-mcp` | `repo`, `read:org`, `read:user` |
| `github` (Copilot HTTP) | GitHub Copilot subscription required |
