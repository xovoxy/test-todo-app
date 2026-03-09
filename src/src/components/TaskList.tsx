import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';

export function TaskList(): React.ReactElement {
  const { state } = useTaskContext();

  if (state.tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-2 sm:space-y-3">
      {state.tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
