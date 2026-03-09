import type { Task, TaskState, TaskAction } from '../types/task';

/**
 * Initial state for the task reducer
 */
export const initialTaskState: TaskState = {
  tasks: [],
};

/**
 * Task reducer - pure function that handles all task state transitions
 * @param state - Current task state
 * @param action - Action to process
 * @returns New task state
 */
export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'ADD_TASK': {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: action.payload.title.trim(),
        completed: false,
        createdAt: Date.now(),
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask],
      };
    }

    case 'TOGGLE_TASK': {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, completed: !task.completed }
            : task
        ),
      };
    }

    case 'DELETE_TASK': {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      };
    }

    case 'LOAD_TASKS': {
      return {
        ...state,
        tasks: action.payload.tasks,
      };
    }

    default:
      return state;
  }
}
