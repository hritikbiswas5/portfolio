# AGENTS.md

## Skills
Before implementing, check installed skills for relevance to the current task
(framework conventions, design audit, etc.) and load any that apply.
Do not wait to be told which skill to use.

## Responses

- Keep responses concise and to the point unless asked otherwise.

## Implementation

- Never implement features yourself when possible — use sub-agents.
- Identify changes that can be done in parallel and use sub-agents efficiently.
- When using sub-agents, act as a coordinator only.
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
- Run the 'reviewer' sub-agent to verify code correctness against OPENCODE_GUIDELINES.md.
- Run the 'visual-reviewer' sub-agent (Playwright MCP) to verify rendered UI against DESIGN.md, testing both EN and DE routes.
- Provide a short summary: what changed, what files were touched, any assumptions made.

## UI Design

- Always follow the design system when creating or modifying components or pages.
- Design system: @DESIGN.md
- Implementation standards: @OPENCODE_GUIDELINES.md