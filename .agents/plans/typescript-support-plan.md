# Plan: Enable JavaScript and TypeScript Support

## Goal
Update the project so both `.js/.jsx` and `.ts/.tsx` files are supported without converting existing files.

## Current State
- `tsconfig.json`: Missing
- `package.json`: Already contains required TypeScript devDependencies
- `next.config.js`: No TypeScript restrictions present

## Planned Changes

### 1. Create `tsconfig.json`
Configuration:
- Next.js App Router compatible
- `strict: false`
- `allowJs: true`
- `jsx: preserve`
- `target: ESNext`
- `baseUrl: .`
- Path alias `@/*` -> `./*`

Include file patterns:
- `**/*.ts`
- `**/*.tsx`
- `**/*.js`
- `**/*.jsx`

### 2. Review `next.config.js`
Ensure TypeScript is not disabled.
No changes expected.

### 3. Review `package.json`
Ensure devDependencies include:
- `typescript`
- `@types/react`
- `@types/node`
- `@types/react-dom`

No changes expected.

## Constraints
- Do not convert existing files to TypeScript.
- Do not modify application logic.
- Touch only `tsconfig.json`, `next.config.js`, or `package.json` if required.
- Do not rename or move files.

## Verification Checklist
- `tsconfig.json` exists
- `allowJs` enabled
- Path alias `@/*` resolves correctly
- Next.js builds successfully
- Both JS and TS files are accepted
