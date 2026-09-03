@AGENTS.md

<!-- obsidian-second-brain:start -->

# Memory lives in Obsidian, not here

This project's memory is the Obsidian vault. Claude holds none of its own.

- **Vault:** `/Users/tohraan/Documents/Obsidian Vault`
- **Project folder:** `/Users/tohraan/Documents/Obsidian Vault/TAK`
- **MOC (read this first):** `/Users/tohraan/Documents/Obsidian Vault/TAK/TAK MOC.md`
- **Build log:** `/Users/tohraan/Documents/Obsidian Vault/TAK/Build Log/<YYYY-MM-DD>.md`
- **Decisions:** `/Users/tohraan/Documents/Obsidian Vault/TAK/Decisions/`

## At the start of every session

Before answering anything about this project's state, history, or design, read:

1. `TAK MOC.md` — in full.
2. The two or three most recent files in `Build Log/`.
3. Any note in `Decisions/` covering the area you are about to touch.

Do this silently — do not narrate it. Never answer "what did we do", "why is it like this",
or "what's left" from conversation memory, from `git log`, or from inference. If it is not
in the vault, treat it as unknown and say so.

## While working

Log a change when it lands, not at the end of the session. Append to today's build log:

```markdown
## HH:MM — short title

**Did** — what landed, in plain language
**Why** — the reasoning, especially anything a future session would otherwise undo
**Tried and rejected** — dead ends, so nobody repeats them
**Broke / still broken** — anything left failing, with the error
**Next** — the handoff

Files: `path/one.ts`, `path/two.sql`
```

Never paste a diff into the log. Git already records what changed; the vault records why.

When a change moves the project's state, update the **Status** section of the MOC too.
When a real architectural or product decision is made, give it its own note in `Decisions/`
and link it from both the log entry and the MOC.

A Stop hook checks this at the end of each turn. If it blocks, write the entry — do not
work around it.

<!-- obsidian-second-brain:end -->
