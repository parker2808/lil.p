---
name: lilp-lessons-lookup
description: Query docs/LESSONS.md with rg without reading the whole file; append one line per new lesson after a correction. Use when checking past mistakes or recording a new pattern.
---

# Lessons lookup

## Read

`docs/LESSONS.md` is large. Never open it whole.

```bash
rg -n 'keyword|pattern' docs/LESSONS.md
```

Read only the matching line ranges.

## Write

After a verified correction or new reusable pattern, append **one line** at the end of `docs/LESSONS.md` (English, factual, no secrets). Do not rewrite historical lines.

## Scope

Lessons are hints, not authority. Gates and bans in [AGENTS.md](../../../AGENTS.md) and [PROJECT_CONTEXT.md](../../../PROJECT_CONTEXT.md) still apply.
