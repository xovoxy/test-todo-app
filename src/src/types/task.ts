/**
 * Task type definition
 * Represents a single todo item
 */
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

/**
 * TaskState type definition
 * Represents the state of all tasks in the application
 */
export interface TaskState {
  tasks: Task[];
}

/**
 * TaskAction union type
 * All possible actions that can be dispatched to modify task state
 */
export type TaskAction =
  | { type: 'ADD_TASK'; payload: { title: string } }
  | { type: 'TOGGLE_TASK'; payload: { id: string } }
  | { type: 'DELETE_TASK'; payload: { id: string } }
  | { type: 'LOAD_TASKS'; payload: { tasks: Task[] } };
