# Tasks: Todo List App

**Feature**: 001-todo-list-app  
**Created**: 2025-03-09  
**Status**: Ready for Implementation

---

## Overview

This task list breaks down the implementation of a React-based Todo List App with TypeScript, Tailwind CSS, and localStorage persistence. Tasks are organized by user story priority to enable incremental delivery.

---

## Phase 1: Setup & Project Initialization

**Goal**: Initialize the project with all dependencies and tooling

### Tasks

- [X] T001 Initialize Vite project with React + TypeScript template at project root
- [X] T002 Install Tailwind CSS and configure tailwind.config.js
- [X] T003 Install Vitest, React Testing Library, and jsdom for testing
- [X] T004 Install additional dependencies: lucide-react for icons
- [X] T005 Configure vite.config.ts with Vitest test environment
- [X] T006 Setup test setup file for React Testing Library
- [X] T007 Configure TypeScript strict mode in tsconfig.json
- [X] T008 Create project folder structure (src/components, src/context, src/hooks, src/reducer, src/types, src/utils)

---

## Phase 2: Foundational Types & Core State

**Goal**: Establish type definitions and core state management infrastructure

### Tasks

- [ ] T009 Create Task type definition in src/types/task.ts
- [ ] T010 Create TaskState type definition in src/types/task.ts
- [ ] T011 Create TaskAction union type in src/types/task.ts
- [ ] T012 Implement taskReducer with ADD_TASK action in src/reducer/taskReducer.ts
- [ ] T013 Implement TOGGLE_TASK action in taskReducer
- [ ] T014 Implement DELETE_TASK action in taskReducer
- [ ] T015 Implement LOAD_TASKS action in taskReducer
- [ ] T016 Write unit tests for taskReducer in src/reducer/taskReducer.test.ts
- [ ] T017 Implement useLocalStorage hook in src/hooks/useLocalStorage.ts
- [ ] T018 Write tests for useLocalStorage hook in src/hooks/useLocalStorage.test.ts
- [ ] T019 Create TaskContext with provider in src/context/TaskContext.tsx
- [ ] T020 Implement localStorage sync in TaskContext useEffect
- [ ] T021 Implement localStorage hydration in TaskContext useEffect on mount

---

## Phase 3: User Story 1 - Create Tasks [US1]

**Story Goal**: Allow users to add new tasks to the todo list

**Priority**: P1

**Independent Test Criteria**: User can open app, type in input field, press Enter or click Add button, and see task appear in list

### Tasks

- [ ] T022 [US1] Create TaskInput component in src/components/TaskInput.tsx
- [ ] T023 [US1] [P] Implement controlled input state in TaskInput
- [ ] T024 [US1] Implement form submission with Enter key support
- [ ] T025 [US1] [P] Add input validation (non-empty, trimmed) in src/utils/validation.ts
- [ ] T026 [US1] Connect TaskInput to TaskContext dispatch for ADD_TASK
- [ ] T027 [US1] Clear input field after successful task creation
- [ ] T028 [US1] Write component tests for TaskInput in src/components/TaskInput.test.tsx
- [ ] T029 [US1] Add basic styling to TaskInput with Tailwind

---

## Phase 4: User Story 2 - View Task List [US2]

**Story Goal**: Display all tasks in an organized, scrollable list

**Priority**: P1

**Independent Test Criteria**: User can see all created tasks displayed, sorted by creation time (newest first), with clear completion status

### Tasks

- [ ] T030 [US2] Create EmptyState component in src/components/EmptyState.tsx
- [ ] T031 [US2] [P] Add friendly empty state message and CTA
- [ ] T032 [US2] Create TaskItem component in src/components/TaskItem.tsx
- [ ] T033 [US2] [P] Display task title in TaskItem
- [ ] T034 [US2] [P] Display completion status with visual distinction (strikethrough for completed)
- [ ] T035 [US2] Create TaskList component in src/components/TaskList.tsx
- [ ] T036 [US2] Connect TaskList to TaskContext to access tasks
- [ ] T037 [US2] Implement sorting by createdAt (newest first)
- [ ] T038 [US2] Render EmptyState when tasks array is empty
- [ ] T039 [US2] Map tasks to TaskItem components
- [ ] T040 [US2] Write component tests for TaskList in src/components/TaskList.test.tsx
- [ ] T041 [US2] Write component tests for TaskItem in src/components/TaskItem.test.tsx
- [ ] T042 [US2] Add styling to TaskList and TaskItem with Tailwind

---

## Phase 5: User Story 3 - Mark Tasks Complete/Incomplete [US3]

**Story Goal**: Allow users to toggle task completion status

**Priority**: P1

**Independent Test Criteria**: User can click/tap on a task checkbox to toggle between complete and incomplete, with immediate visual feedback

### Tasks

- [ ] T043 [US3] Add checkbox to TaskItem for toggling completion
- [ ] T044 [US3] Connect checkbox to TaskContext dispatch for TOGGLE_TASK
- [ ] T045 [US3] Implement visual feedback for completed tasks (strikethrough, gray text)
- [ ] T046 [US3] [P] Add ARIA labels for accessibility on toggle control
- [ ] T047 [US3] Ensure only clicked task changes status
- [ ] T048 [US3] Update TaskItem tests for toggle functionality
- [ ] T049 [US3] Add hover states and focus indicators for toggle control

---

## Phase 6: User Story 4 - Delete Tasks [US4]

**Story Goal**: Allow users to remove tasks from the list

**Priority**: P2

**Independent Test Criteria**: User can click delete button next to a task and see it removed immediately from the list

### Tasks

- [ ] T050 [US4] Add delete button to TaskItem using lucide-react Trash icon
- [ ] T051 [US4] Connect delete button to TaskContext dispatch for DELETE_TASK
- [ ] T052 [US4] Ensure task is removed immediately from UI
- [ ] T053 [US4] [P] Add ARIA labels for accessibility on delete button
- [ ] T054 [US4] Ensure other tasks remain unaffected when one is deleted
- [ ] T055 [US4] Update TaskItem tests for delete functionality
- [ ] T056 [US4] Add hover states and focus indicators for delete button

---

## Phase 7: App Composition & Integration

**Goal**: Compose all components into the main App and verify full flow

### Tasks

- [ ] T057 Create main App.tsx composition with TaskInput and TaskList
- [ ] T058 Wrap App with TaskContext provider
- [ ] T059 Add global styles and layout in App.tsx
- [ ] T060 Implement responsive design with Tailwind (mobile-first)
- [ ] T061 Write E2E flow test: Create → View → Complete → Delete
- [ ] T062 Write test for localStorage persistence across reloads
- [ ] T063 Verify all 4 user stories work together

---

## Phase 8: Polish & Cross-Cutting Concerns

**Goal**: Final quality assurance, styling polish, and edge case handling

### Tasks

- [ ] T064 Add loading state for localStorage hydration
- [ ] T065 Handle localStorage errors (quota exceeded, unavailable)
- [ ] T066 Add input sanitization to prevent XSS in task titles
- [ ] T067 Implement character limit for task titles (200 chars)
- [ ] T068 Add visual feedback for validation errors (empty input)
- [ ] T069 Add keyboard navigation support (Tab, Shift+Tab)
- [ ] T070 Verify 80% test coverage across all files
- [ ] T071 Run TypeScript strict mode check with zero errors
- [ ] T072 Verify responsive design on mobile viewport
- [ ] T073 Add favicon and page title
- [ ] T074 Final visual polish with Tailwind (spacing, colors, shadows)
- [ ] T075 Performance check: verify <100ms interaction response

---

## Dependency Graph

```
Phase 1 (Setup)
    ↓
Phase 2 (Foundational Types & State)
    ↓
Phase 3 (US1 - Create) ─┐
Phase 4 (US2 - View) ───┼→ Phase 7 (Integration)
Phase 5 (US3 - Toggle) ─┤
Phase 6 (US4 - Delete) ─┘
    ↓
Phase 8 (Polish)
```

**Story Dependencies**:
- US1 (Create) can be developed independently with tests
- US2 (View) depends on US1 for test data, but components can be built in parallel
- US3 (Toggle) builds on US2 (needs TaskItem)
- US4 (Delete) builds on US2 (needs TaskItem)

---

## Parallel Execution Opportunities

### Can be done in parallel:

1. **Within Phase 2**:
   - T016 (reducer tests) can run parallel to T017-T021 (hooks and context)

2. **Within Phase 3 (US1)**:
   - T023 (input state) and T025 (validation) are independent

3. **Within Phase 4 (US2)**:
   - T030-T031 (EmptyState) and T032-T034 (TaskItem display) are independent
   - T040 (TaskList tests) and T041 (TaskItem tests) are independent

4. **US3 and US4**:
   - Can be developed in parallel once TaskItem exists

---

## Implementation Strategy

### MVP Scope
- Complete Phase 1-4 (Setup, Foundational, US1, US2)
- This delivers: Create tasks + View task list
- Users can immediately start using the core functionality

### Incremental Delivery
1. **Sprint 1**: Phases 1-2 (Setup + State management)
2. **Sprint 2**: Phases 3-4 (US1 + US2 - Core functionality)
3. **Sprint 3**: Phases 5-6 (US3 + US4 - Complete CRUD)
4. **Sprint 4**: Phases 7-8 (Integration + Polish)

### Success Criteria Checklist
- [ ] All 4 user stories functional
- [ ] 80% test coverage
- [ ] TypeScript strict mode, zero errors
- [ ] localStorage persistence working
- [ ] Responsive design (mobile-friendly)
- [ ] <1s first paint, <100ms interaction response

---

## Task Summary

| Phase | Tasks | Story | Priority |
|-------|-------|-------|----------|
| Phase 1: Setup | 8 | - | - |
| Phase 2: Foundational | 13 | - | - |
| Phase 3: US1 - Create | 8 | US1 | P1 |
| Phase 4: US2 - View | 13 | US2 | P1 |
| Phase 5: US3 - Toggle | 7 | US3 | P1 |
| Phase 6: US4 - Delete | 7 | US4 | P2 |
| Phase 7: Integration | 7 | - | - |
| Phase 8: Polish | 12 | - | - |
| **Total** | **75** | - | - |

---

## File Structure Reference

```
src/
├── components/
│   ├── TaskInput.tsx
│   ├── TaskInput.test.tsx
│   ├── TaskList.tsx
│   ├── TaskList.test.tsx
│   ├── TaskItem.tsx
│   ├── TaskItem.test.tsx
│   └── EmptyState.tsx
├── context/
│   └── TaskContext.tsx
├── hooks/
│   ├── useLocalStorage.ts
│   └── useLocalStorage.test.ts
├── reducer/
│   ├── taskReducer.ts
│   └── taskReducer.test.ts
├── types/
│   └── task.ts
├── utils/
│   └── validation.ts
├── App.tsx
├── App.test.tsx
└── main.tsx
```
