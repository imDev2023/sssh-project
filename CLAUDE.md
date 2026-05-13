# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ssshhh** — an ephemeral web chat app. Users get a unique 6-character alphanumeric ID, share the URL (`/<userId>`), and chat with one other person. All messages are transient: only the last 1 minute of chat is shown, and the link expires after 5 minutes of inactivity (clearing all messages).

## Core Product Rules (from spec)

- **Max 2 participants** per link at any moment. If a 3rd person opens the link, show an error message.
- **Session starts** on the first message sent.
- **Rolling 1-minute history**: past messages beyond 1 minute are deleted.
- **5-minute inactivity expiry**: no messages in 5 mins → link expires, all chats cleared, user is told to generate a new ID.
- **Two users get distinct colors** to distinguish their messages.
- These rules must be **shown explicitly to users** in the UI.

## Architecture Decisions (from spec)

- **Backend**: Supabase (prefer Realtime for live chat if available on the free plan; fall back to polling).
- **Landing page**: Plain HTML/CSS with a hero section and a "Generate ID & Start Chatting" button.
- **Chat UI**: Separate from the landing page, served at `/<userId>`.

## Archon Workflows

This repo has Archon configured (`.claude/skills/archon/`). Use `archon workflow list` to see available workflows, and run them with:

```bash
archon workflow run <workflow-name> --branch <branch-name> "<message>"
```

Always run Archon commands with `run_in_background: true` — they are long-running.
