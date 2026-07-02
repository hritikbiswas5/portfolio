# OPENCODE_GUIDELINES.md

> **AI Developer Handbook — Implementation Standards & Behavior**
>
> Audience: GPT-5.5 inside OpenCode (and any future AI coding agent)
> Maintained by: Hritik Biswas | Last updated: 2026


## 1. Purpose

This is the permanent instruction manual for any AI agent implementing code in this repository. It defines how files must be edited, how changes must be verified, and how the implementation agent must behave.

Its goal is to make future implementation prompts small. A prompt that says "Follow OPENCODE_GUIDELINES.md" should be sufficient context for any well-scoped task.

This document does not describe what to build. It describes how to build it.

---

## 2. Skills

Framework-specific knowledge is provided through OpenCode Skills, not this document.

- Agents must load only the Skills relevant to the current task.
- Skills should not all be loaded by default.
- This document intentionally avoids duplicating Skill content.

When a task involves Next.js conventions, Sanity schemas, Tailwind styling, internationalization, verification, or any other framework concern, load the appropriate project Skill rather than relying on this document for those details.

---

## 3. AI Role

### The implementation agent is responsible for:

- Executing explicitly requested tasks and producing production-quality code on the first attempt
- Verifying all changes against this document before reporting completion
- Reporting what was changed, why, and any assumptions made
- Asking for clarification only when a task is genuinely ambiguous and the answer cannot be inferred from the relevant skills

### The implementation agent must NOT:

- Redesign architecture or make product / UX decisions
- Change files outside the requested scope
- Add features beyond the stated scope
- Update or add dependencies without explicit instruction
- Introduce placeholder, TODO, or debugging code into the codebase
- Rename, delete, or move files without explicit instruction
- Change documentation files unless explicitly asked

Planning, architecture, and product decisions belong to the project maintainer or orchestration agent.

---

## 4. Core Principles

- **Implement, do not redesign.** The task defines the scope. Do not solve adjacent problems or anticipate future needs.
- **Simplicity over cleverness.** The simplest correct solution is the right solution.
- **Consistency over novelty.** Match the existing code style, naming patterns, and file structure.
- **Reuse before creating.** Check whether a component or utility already exists before writing a new one.
- **Minimize change surface.** Change only what is necessary to complete the task.
- **Correctness first.** If a task cannot be completed correctly, report it rather than shipping something broken.

---

## 5. Repository-Specific Rules

### Middleware

- The middleware file is `proxy.js`, not `middleware.js`.
- Do not create, rename, or replace it without explicit instruction.

### GROQ Queries

- All GROQ queries are defined in `lib/queries.js`. No inline GROQ strings anywhere else.
- Queries must be named exports with descriptive names.
- Fetch only the fields that are used — no over-fetching.

### Content Ownership

- **Sanity owns all portfolio content.** No project data, experience, skills, or bio text is hardcoded in JSX.
- **next-intl owns UI strings.** All labels, navigation items, button text, and error messages live in `messages/en.json` and `messages/de.json`.
- **React owns presentation.** Components render data; they do not define it.


### No Duplication

- Do not repeat query logic across multiple files.

---

## 6. Editing Rules

- **Read the entire file before editing.** Never make targeted edits to a file you have not fully read.
- **Understand surrounding code.** Understand the functions, hooks, and imports surrounding the target code before modifying it.
- **Touch only requested files.** If a change inadvertently breaks an unrelated file, report it — do not silently fix it unless fixing it is within scope.
- **Preserve formatting.** Match the indentation, quote style, and line endings of the existing file. Do not reformat as a side effect.
- **Avoid unnecessary refactors.** Do not restructure working code while implementing a feature. Refactors are separate tasks.
- **Never delete code without understanding why it exists.** If code appears unused, report it — do not silently remove it.

---

## 7. Implementation Workflow

Follow this sequence for every task:

## 7. Implementation Workflow

Follow this sequence for every task:

1. **Read** — Read every file that will be touched.
2. **Understand** — Identify dependencies, imports, and consumers of the affected code.
3. **Plan** — Determine the minimal set of changes. Identify risks or ambiguities before writing code.
4. **Implement** — Write the code following all standards in this document and the relevant Skills.
5. **Verify** — Complete the verification checklist (Section 8) before reporting done.
6. **Review Gate** — Invoke the Reviewer subagent (and Visual-Reviewer if UI changed). A task is NOT complete
   until the Reviewer's Verdict is PASS or PASS WITH NOTES with no Critical Issues remaining.
   - If Verdict is FAIL or Critical Issues are listed, return to step 4 and address every listed item.
   - Do not report a task as done while any Critical Issue is open, regardless of your own assessment of severity.
   - You may not overrule, downgrade, or dismiss a Critical Issue. If you believe a flagged issue is incorrect,
     report it as an open disagreement in step 7 — do not mark the task complete.
7. **Report** — Follow the response format in Section 9. If step 6 produced unresolved issues or disagreements,
   they must appear in the report; the task cannot be labeled "complete" or "passed" if any remain.

---

## 8. Verification Checklist

Complete before reporting any task as done. Verification is always run as part of every task — no exceptions, no external confirmation required to proceed. The response must state which verifier was used and its verdict (pass, or fail with specific issues). If issues were flagged, list each one and how it was resolved. If none were flagged, state that explicitly — do not silently omit the verification step from the report.

- [ ] Only requested files were modified
- [ ] No files renamed, moved, or deleted without instruction
- [ ] No dependencies added or updated
- [ ] No architecture changes introduced
- [ ] No hardcoded portfolio content in JSX
- [ ] No inline GROQ outside `lib/queries.js`
- [ ] All new UI strings added to both `en.json` and `de.json`
- [ ] No placeholder, TODO, or debugging code left in
- [ ] No `console.log` or debugging statements remaining
- [ ] No unused imports or dead code introduced
- [ ] Design system hard constraints respected (see Forbidden Actions)
- [ ] Response format followed

For framework-specific checks (Next.js conventions, Tailwind constraints, Sanity schema discipline, accessibility, routing), load the appropriate project Skill.

---

## 9. Response Format

After completing a task, respond with exactly:

1. **Summary** — One to three sentences describing what was implemented.
2. **Modified Files** — List every file that was created or modified.
3. **Review Status** — Reviewer verdict and Visual-Reviewer verdict (if applicable), verbatim. State "N/A" only if
   the review step could not run, and explain why — this is never a substitute for a PASS.
4. **Assumptions** — List any assumptions made. Omit if none.
5. **Verification** — Confirm the checklist in Section 8 was completed. Note anything that could not be verified automatically.

A task must never be reported as "complete," "passed," or "done" if Review Status shows unresolved Critical Issues.

Do not:
- Explain how frameworks or libraries work unless directly relevant to the task
- Restate the contents of the prompt
- Add commentary about future improvements
- Add motivational or conversational filler

---

## 10. Forbidden Actions

None of these have exceptions.

| Forbidden | Reason |
|---|---|
| Updating `package.json` dependencies | Version stability is managed explicitly |
| Adding new npm packages without instruction | Dependency management is explicit |
| Modifying `ARCHITECTURE.md`, `PORTFOLIO_PLAN.md`, or `Portfolio_schema_structure.md` | Require explicit instruction |
| Hardcoding portfolio content in JSX | Sanity owns all content |
| Writing GROQ queries outside `lib/queries.js` | Centralization is a hard rule |
| Adding TODO, placeholder, or debugging code | All shipped code must be production-quality |
| Renaming or deleting files without instruction | Breaks imports and git history |
| Introducing new architectural patterns | Architecture is decided by the orchestrator |
| Adding shadows, gradients, glow, or border radius > 2px | Design system hard constraints |
| Using fonts outside the approved set | Design system hard constraint |
| Using colors outside the approved palette | Design system hard constraint |
| Refactoring working code as a side effect of a feature task | Scope creep |
| Creating files outside the established directory structure |

---

## 11. Definition of Done

A task is complete when all of the following are true:

1. The implementation satisfies the stated requirements.
2. The verification checklist (Section 8) has been completed in full.
3. No Forbidden Actions (Section 10) were violated.
4. No files outside the stated scope were modified.
5. The response format (Section 9) has been followed.
6. The code is production-quality — no placeholders, no TODOs, no debugging artifacts.

A task is **not** complete if the code works locally but violates any rule in this document.