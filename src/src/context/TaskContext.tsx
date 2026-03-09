import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { Task, TaskState, TaskAction } from '../types/task';
import { taskReducer, initialTaskState } from '../reducer/taskReducer';
import { useLocalStorage } from '../hooks/useLocalStorage';

// localStorage key for tasks
const TASKS_STORAGE_KEY = 'todo-app-tasks';

/**
 * Context type definition
 */
interface TaskContextType {
  state: TaskState;
  dispatch: React.Dispatch<TaskAction>;
  isLoading: boolean;
}

/**
 * Create the TaskContext with undefined as default
 * This ensures we check for provider usage
 */
const TaskContext = createContext<TaskContextType | undefined>(undefined);

/**
 * Props for TaskProvider component
 */
interface TaskProviderProps {
  children: React.ReactNode;
}

/**
 * TaskProvider component
 * Wraps the application and provides task state and dispatch to all children
 */
export function TaskProvider({ children }: TaskProviderProps): React.ReactElement {
  const [storedTasks, setStoredTasks, removeStoredTasks] = useLocalStorage<Task[]>(
    TASKS_STORAGE_KEY,
    []
  );
  const [isLoading, setIsLoading] = React.useState(true);

  // Initialize reducer with stored tasks
  const [state, dispatch] = useReducer(taskReducer, initialTaskState);

  // Hydrate state from localStorage on mount
  useEffect(() => {
    if (storedTasks.length > 0) {
      dispatch({ type: 'LOAD_TASKS', payload: { tasks: storedTasks } });
    }
    setIsLoading(false);
  }, []); // Only run on mount

  // Sync to localStorage whenever tasks change
  useEffect(() => {
    if (!isLoading) {
      setStoredTasks(state.tasks);
    }
  }, [state.tasks, isLoading, setStoredTasks]);

  const value: TaskContextType = {
    state,
    dispatch,
    isLoading,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

/**
 * Custom hook to use the TaskContext
 * @throws Error if used outside of TaskProvider
 */
export function useTaskContext(): TaskContextType {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
}

// Re-export types for convenience
export type { Task, TaskState, TaskAction };
