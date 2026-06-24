# AGENTS.md

## Responses

- Keep responses concise and to the point unless asked otherwise.

## Implementation

- Never implement features yourself when possible — use sub-agents.
- Identify changes that can be done in parallel and use sub-agents efficiently.
- When using sub-agents, act as a coordinator only.
- Models: Use `campuski/GPT-5-Studierende` for complex tasks (coding), `opencode/deepseek-v4-flash-free` for mid-tier tasks (documentation, reviews), and `opencode/north-mini-code-free` for simple tasks (formatting, small fixes).
- Touch only the files required by the task. Do not modify unrelated files.
- Do not add dependencies without explicit instruction.
- Do not rename, move, or delete files without explicit instruction.
- Do not leave TODOs, placeholders, or `console.log` statements in code.

## Content Rules

- Sanity owns all portfolio content. Never hardcode it in JSX.
- `messages/en.json` and `messages/de.json` own all UI strings.
- All GROQ queries live in `lib/queries.js` only — no inline queries anywhere else.

## After Every Implementation

- Run lint, type check, and `next build`.
- Show the contents of every file created or modified.
- Provide a short summary: what changed, what files were touched, any assumptions made.

## UI Design

- Always follow the design system when creating or modifying components or pages.
- Design system: @DESIGN.md