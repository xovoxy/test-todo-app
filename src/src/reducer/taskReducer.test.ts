import { describe, it, expect, beforeEach, vi } from 'vitest';
import { taskReducer, initialTaskState } from './taskReducer';
import type { TaskState, TaskAction } from '../types/task';

describe('taskReducer', () => {
  let state: TaskState;

  beforeEach(() => {
    state = { ...initialTaskState };
    // Mock crypto.randomUUID for consistent testing
    vi.stubGlobal('crypto', {
      randomUUID: vi.fn().mockReturnValue('test-uuid-123'),
    });
  });

  describe('ADD_TASK', () => {
    it('should add a new task to the state', () => {
      const action: TaskAction = {
        type: 'ADD_TASK',
        payload: { title: 'Test Task' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks).toHaveLength(1);
      expect(newState.tasks[0]).toMatchObject({
        id: 'test-uuid-123',
        title: 'Test Task',
        completed: false,
      });
      expect(newState.tasks[0].createdAt).toBeDefined();
    });

    it('should trim the task title', () => {
      const action: TaskAction = {
        type: 'ADD_TASK',
        payload: { title: '  Trimmed Task  ' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks[0].title).toBe('Trimmed Task');
    });

    it('should not mutate the original state', () => {
      const action: TaskAction = {
        type: 'ADD_TASK',
        payload: { title: 'Test Task' },
      };

      const newState = taskReducer(state, action);

      expect(state.tasks).toHaveLength(0);
      expect(newState.tasks).toHaveLength(1);
    });

    it('should add multiple tasks', () => {
      let newState = taskReducer(state, {
        type: 'ADD_TASK',
        payload: { title: 'Task 1' },
      });

      vi.stubGlobal('crypto', {
        randomUUID: vi.fn().mockReturnValue('test-uuid-456'),
      });

      newState = taskReducer(newState, {
        type: 'ADD_TASK',
        payload: { title: 'Task 2' },
      });

      expect(newState.tasks).toHaveLength(2);
      expect(newState.tasks[0].title).toBe('Task 1');
      expect(newState.tasks[1].title).toBe('Task 2');
    });
  });

  describe('TOGGLE_TASK', () => {
    beforeEach(() => {
      state = {
        tasks: [
          {
            id: 'task-1',
            title: 'Task 1',
            completed: false,
            createdAt: 1000,
          },
          {
            id: 'task-2',
            title: 'Task 2',
            completed: true,
            createdAt: 2000,
          },
        ],
      };
    });

    it('should toggle incomplete task to complete', () => {
      const action: TaskAction = {
        type: 'TOGGLE_TASK',
        payload: { id: 'task-1' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks[0].completed).toBe(true);
    });

    it('should toggle complete task to incomplete', () => {
      const action: TaskAction = {
        type: 'TOGGLE_TASK',
        payload: { id: 'task-2' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks[1].completed).toBe(false);
    });

    it('should not affect other tasks when toggling', () => {
      const action: TaskAction = {
        type: 'TOGGLE_TASK',
        payload: { id: 'task-1' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks[1].completed).toBe(true);
      expect(newState.tasks[0].completed).toBe(true);
    });

    it('should not mutate the original state', () => {
      const action: TaskAction = {
        type: 'TOGGLE_TASK',
        payload: { id: 'task-1' },
      };

      const newState = taskReducer(state, action);

      expect(state.tasks[0].completed).toBe(false);
      expect(newState.tasks[0].completed).toBe(true);
    });

    it('should handle non-existent task id gracefully', () => {
      const action: TaskAction = {
        type: 'TOGGLE_TASK',
        payload: { id: 'non-existent' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks).toHaveLength(2);
      expect(newState.tasks[0].completed).toBe(false);
      expect(newState.tasks[1].completed).toBe(true);
    });
  });

  describe('DELETE_TASK', () => {
    beforeEach(() => {
      state = {
        tasks: [
          {
            id: 'task-1',
            title: 'Task 1',
            completed: false,
            createdAt: 1000,
          },
          {
            id: 'task-2',
            title: 'Task 2',
            completed: true,
            createdAt: 2000,
          },
          {
            id: 'task-3',
            title: 'Task 3',
            completed: false,
            createdAt: 3000,
          },
        ],
      };
    });

    it('should delete the specified task', () => {
      const action: TaskAction = {
        type: 'DELETE_TASK',
        payload: { id: 'task-2' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks).toHaveLength(2);
      expect(newState.tasks.find((t) => t.id === 'task-2')).toBeUndefined();
    });

    it('should not affect other tasks when deleting', () => {
      const action: TaskAction = {
        type: 'DELETE_TASK',
        payload: { id: 'task-2' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks[0].id).toBe('task-1');
      expect(newState.tasks[1].id).toBe('task-3');
    });

    it('should not mutate the original state', () => {
      const action: TaskAction = {
        type: 'DELETE_TASK',
        payload: { id: 'task-2' },
      };

      const newState = taskReducer(state, action);

      expect(state.tasks).toHaveLength(3);
      expect(newState.tasks).toHaveLength(2);
    });

    it('should handle non-existent task id gracefully', () => {
      const action: TaskAction = {
        type: 'DELETE_TASK',
        payload: { id: 'non-existent' },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks).toHaveLength(3);
    });
  });

  describe('LOAD_TASKS', () => {
    it('should load tasks from payload', () => {
      const tasksToLoad = [
        {
          id: 'loaded-1',
          title: 'Loaded Task 1',
          completed: false,
          createdAt: 1000,
        },
        {
          id: 'loaded-2',
          title: 'Loaded Task 2',
          completed: true,
          createdAt: 2000,
        },
      ];

      const action: TaskAction = {
        type: 'LOAD_TASKS',
        payload: { tasks: tasksToLoad },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks).toHaveLength(2);
      expect(newState.tasks).toEqual(tasksToLoad);
    });

    it('should replace existing tasks', () => {
      state = {
        tasks: [
          {
            id: 'old-task',
            title: 'Old Task',
            completed: false,
            createdAt: 500,
          },
        ],
      };

      const newTasks = [
        {
          id: 'new-task',
          title: 'New Task',
          completed: true,
          createdAt: 1000,
        },
      ];

      const action: TaskAction = {
        type: 'LOAD_TASKS',
        payload: { tasks: newTasks },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks).toHaveLength(1);
      expect(newState.tasks[0].id).toBe('new-task');
    });

    it('should handle empty tasks array', () => {
      const action: TaskAction = {
        type: 'LOAD_TASKS',
        payload: { tasks: [] },
      };

      const newState = taskReducer(state, action);

      expect(newState.tasks).toHaveLength(0);
    });

    it('should not mutate the original state', () => {
      const tasksToLoad = [
        {
          id: 'loaded-1',
          title: 'Loaded Task',
          completed: false,
          createdAt: 1000,
        },
      ];

      const action: TaskAction = {
        type: 'LOAD_TASKS',
        payload: { tasks: tasksToLoad },
      };

      const newState = taskReducer(state, action);

      expect(state.tasks).toHaveLength(0);
      expect(newState.tasks).toHaveLength(1);
    });
  });

  describe('default case', () => {
    it('should return current state for unknown action type', () => {
      // @ts-expect-error - Testing unknown action type
      const action: TaskAction = { type: 'UNKNOWN_ACTION' };

      const newState = taskReducer(state, action);

      expect(newState).toEqual(state);
    });
  });
});
