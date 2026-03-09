<!--
Sync Impact Report
==================
Version change: 1.0.0 (new)
Modified principles: N/A (initial creation)
Added sections: Core Principles (5), Governance
Removed sections: None
Templates requiring updates:
  - ✅ .specify/templates/plan-template.md (no changes needed)
  - ✅ .specify/templates/spec-template.md (no changes needed)
  - ✅ .specify/templates/tasks-template.md (no changes needed)
Follow-up TODOs: None
-->

# test-todo-app Constitution

## Core Principles

### I. Component-First Architecture
Every feature starts as a standalone React component; Components must be self-contained, independently testable, and documented; Clear single responsibility required - no organizational-only components.

**Rationale**: Small, focused components are easier to test, reuse, and maintain. This aligns with React best practices and enables rapid iteration.

### II. Type Safety First (NON-NEGOTIABLE)
All code must be written in TypeScript with strict type checking enabled; No `any` types without explicit justification and documentation; Interface definitions required for all props, state, and API contracts.

**Rationale**: Type safety catches errors at compile time, improves IDE support, and makes refactoring safer. For a todo app that will grow, this foundation is critical.

### III. Test-First Development (NON-NEGOTIABLE)
TDD mandatory: Tests written → Requirements clarified → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced; Minimum 80% code coverage required.

**Rationale**: Testing ensures reliability of task CRUD operations. Given localStorage persistence, tests verify data integrity across sessions.

### IV. Tailwind CSS Utility-First Styling
All styling via Tailwind utility classes; No inline styles except for dynamic values; Consistent spacing scale and color palette enforced through design tokens.

**Rationale**: Utility-first CSS enables rapid UI development while maintaining consistency. Tailwind's purge feature keeps bundle size minimal for a simple todo app.

### V. Data Persistence & Integrity
localStorage is the persistence layer; All data mutations must handle storage errors gracefully; Data schema versioning required for backward compatibility.

**Rationale**: As a client-side app, localStorage provides simple persistence. Schema versioning ensures user data survives app updates.

## Technology Stack Constraints

- **Framework**: React 18+ with hooks
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Testing**: Vitest + React Testing Library
- **Build Tool**: Vite
- **Package Manager**: pnpm (preferred) or npm

## Development Workflow

### Code Quality Gates
1. ESLint must pass with zero errors
2. TypeScript compilation must succeed
3. All tests must pass
4. Coverage threshold: 80% minimum

### Review Requirements
- Self-review checklist before PR
- Focus areas: Type safety, test coverage, accessibility

### Commit Message Format
```
type(scope): description

[optional body]
```
Types: feat, fix, docs, style, refactor, test, chore

## Governance

This constitution supersedes all other practices for the test-todo-app project.

### Amendment Process
1. Propose change with rationale
2. Review impact on existing code
3. Update version according to semantic rules
4. Document in Sync Impact Report

### Version Policy
- MAJOR: Breaking changes to principles or constraints
- MINOR: New principle added or guidance expanded
- PATCH: Clarifications, wording improvements

### Compliance Verification
All PRs must verify compliance with these principles. Complexity must be justified against simplicity principle.

---

**Version**: 1.0.0 | **Ratified**: 2025-03-09 | **Last Amended**: 2025-03-09
