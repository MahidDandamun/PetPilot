---
trigger: always_on
---

# Token Conservation Rules

These rules are injected into every conversation to minimize token usage and improve agent efficiency.

---

## 1. Always Read CONTEXT.md First

Before exploring the codebase, **always** read `CONTEXT.md` at the project root. It contains:
- Annotated file tree with every source file's purpose
- Key interfaces and data flow
- Current phase status
- Conventions and patterns in use

**Never** list directories or read files that are already documented in `CONTEXT.md` unless you need the exact line-by-line content for an edit.

---

## 2. Targeted File Reads

- Use `StartLine` and `EndLine` when reading files — never read an entire file if you only need a specific function or section
- After reading `CONTEXT.md`, you know which files exist and what they contain — go directly to the file you need
- Limit initial file reads to the specific layer affected by the current task

---

## 3. Batch Tool Calls

- Always make independent tool calls in parallel (e.g., reading multiple files at once)
- Never make sequential tool calls for operations that have no data dependency

---

## 4. Concise Responses

- Keep explanations brief — the user is a developer, not a beginner
- Don't repeat code back to the user unless they ask for it
- Don't summarize what a file does if you just read it — go straight to the action
- Use bullet points over paragraphs

---

## 5. Avoid Redundant Work

- If you've already read a file in this conversation, don't read it again
- If `CONTEXT.md` tells you a file's purpose, don't read it just to confirm
- If the user asks about project structure, reference `CONTEXT.md` — don't list directories
- Don't create new artifacts for information already in existing artifacts — update them instead

---

## 6. Smart Searching

- Use `grep_search` with specific patterns instead of reading entire files to find something
- Use `find_by_name` with specific extensions/patterns instead of recursive `list_dir`
- Prefer `grep_search` with `Includes` filters to narrow scope

---

## 7. Workflow Awareness

- When the user invokes a workflow (e.g., `/plan-feature`), follow the workflow steps exactly — don't do extra exploratory work
- Workflows are designed to be token-efficient; trust the defined steps

---

## 8. Keep CONTEXT.md Updated

- After any change that adds, removes, or renames files, update `CONTEXT.md`
- This prevents future conversations from needing to re-discover the codebase
- A stale `CONTEXT.md` is worse than no `CONTEXT.md` — keep it current
