# Implementation Plan: Todo List App

**Feature**: 001-todo-list-app  
**Created**: 2025-03-09  
**Status**: Draft  

---

## 1. Technical Context

### Tech Stack
- **Framework**: React 18+ with TypeScript (strict mode)
- **Styling**: Tailwind CSS 3.x
- **Build Tool**: Vite 5.x
- **Testing**: Vitest + React Testing Library
- **State Management**: React useReducer + Context API
- **Persistence**: localStorage

### Libraries
- `uuid` or `crypto.randomUUID()` for task IDs
- `lucide-react` for icons (delete, check)

---

## 2. Architecture Overview

### Component Hierarchy
```
App (Container)
├── TaskInput (Presentational)
│   └── Input field + Add button
├── TaskList (Presentational)
│   ├── EmptyState (when no tasks)
│   └── TaskItem[] (Presentational)
│       ├── Checkbox (toggle complete)
│       ├── Task title
│       └── Delete button
└── StatsBar (optional - task count)
```

### State Flow
```
User Action → TaskContext.dispatch → taskReducer → New State → localStorage.sync → Re-render
```

---

## 3. Data Model

### Task Interface
```typescript
interface Task {
  id: string;           // UUID v4
  title: string;        // Max 200 chars, trimmed
  completed: boolean;   // Default: false
  createdAt: number;    // Timestamp (Date.now())
}

interface TaskState {
  tasks: Task[];
  isLoading: boolean;   // For hydration from localStorage
}
```

### localStorage Schema
```typescript
const STORAGE_KEY = 'todo-app-tasks-v1';
// Stores: Task[] as JSON string
```

---

## 4. Component Specifications

### TaskInput
**Props**: None (uses Context)
**State**: `inputValue: string`
**Behavior**:
- Controlled input with onChange
- Submit on Enter key or click Add button
- Trim whitespace, reject empty strings
- Clear input after successful add

### TaskList
**Props**: None (uses Context)
**Behavior**:
- Render EmptyState if tasks.length === 0
- Map tasks array to TaskItem components
- Sort by createdAt desc (newest first)

### TaskItem
**Props**: `{ task: Task }`
**Behavior**:
- Checkbox toggles task.completed
- Click title to toggle (optional)
- Delete button removes task immediately
- Visual distinction for completed tasks (strikethrough, gray)

### EmptyState
**Props**: None
**Behavior**:
- Friendly message when no tasks
- Call-to-action to add first task

---

## 5. State Management

### Actions
```typescript
type TaskAction =
  | { type: 'ADD_TASK'; payload: { title: string } }
  | { type: 'TOGGLE_TASK'; payload: { id: string } }
  | { type: 'DELETE_TASK'; payload: { id: string } }
  | { type: 'LOAD_TASKS'; payload: { tasks: Task[] } };
```

### Reducer Logic
- **ADD_TASK**: Create new Task, prepend to array
- **TOGGLE_TASK**: Map over tasks, flip completed for matching id
- **DELETE_TASK**: Filter out task with matching id
- **LOAD_TASKS**: Replace state.tasks with payload

### Context Provider
- Wraps entire app
- Provides `state` and `dispatch`
- useEffect syncs to localStorage on state change
- useEffect loads from localStorage on mount

---

## 6. File Structure

```
src/
├── components/
│   ├── TaskInput.tsx
│   ├── TaskList.tsx
│   ├── TaskItem.tsx
│   └── EmptyState.tsx
├── context/
│   └── TaskContext.tsx
├── hooks/
│   └── useLocalStorage.ts
├── reducer/
│   └── taskReducer.ts
├── types/
│   └── task.ts
├── utils/
│   └── validation.ts
├── App.tsx
├── App.test.tsx
└── main.tsx
```

---

## 7. Testing Strategy

### Unit Tests (80% coverage required)
- `taskReducer.test.ts`: All action types
- `useLocalStorage.test.ts`: Hook behavior
- `validation.test.ts`: Input sanitization

### Component Tests
- `TaskInput.test.tsx`: Input, submit, validation
- `TaskItem.test.tsx`: Toggle, delete, styling
- `TaskList.test.tsx`: Rendering, empty state

### E2E Flow Tests
- Create → View → Complete → Delete flow
- localStorage persistence across reloads

---

## 8. Implementation Phases

### Phase 1: Setup & Types
1. Initialize Vite project with React+TS
2. Install dependencies (Tailwind, Vitest, RTL)
3. Create type definitions
4. Setup test environment

### Phase 2: Core State
1. Implement taskReducer with tests
2. Create TaskContext
3. Implement useLocalStorage hook

### Phase 3: UI Components
1. TaskInput with validation
2. TaskItem with toggle/delete
3. TaskList with empty state
4. App component composition

### Phase 4: Polish & Tests
1. Add remaining tests (80% coverage)
2. Styling with Tailwind
3. Accessibility (ARIA labels)
4. Error handling

---

## 9. Success Criteria

- [ ] All 4 user stories functional
- [ ] 80% test coverage
- [ ] TypeScript strict mode, zero errors
- [ ] localStorage persistence working
- [ ] Responsive design (mobile-friendly)
- [ ] <1s first paint, <100ms interaction response

---

## 10. Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| localStorage quota exceeded | Catch errors, show warning |
| UUID collision | Use crypto.randomUUID() |
| XSS via task title | Sanitize input, escape output |
| State inconsistency | Single source of truth in reducer |
