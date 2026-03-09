import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { TaskState, TaskAction, Task } from '../types/task';
import { taskReducer, initialTaskState } from '../reducer/taskReducer';

interface TaskContextType {
  state: TaskState;
  dispatch: React.Dispatch<TaskAction>;
  isLoading: boolean;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
  initialTasks?: Task[];
}

export function TaskProvider({ children, initialTasks }: TaskProviderProps): React.ReactElement {
  const [state, dispatch] = useReducer(taskReducer, {
    ...initialTaskState,
    tasks: initialTasks || initialTaskState.tasks
  });
  const isLoading = false;

  return (
    <TaskContext.Provider value={{ state, dispatch, isLoading }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext(): TaskContextType {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
}

export type { TaskState, TaskAction };
