import React from 'react';
import { Trash2 } from 'lucide-react';
import type { Task } from '../types/task';
import { useTaskContext } from '../context/TaskContext';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps): React.ReactElement {
  const { dispatch } = useTaskContext();

  const handleToggle = (): void => {
    dispatch({ type: 'TOGGLE_TASK', payload: { id: task.id } });
  };

  const handleDelete = (): void => {
    dispatch({ type: 'DELETE_TASK', payload: { id: task.id } });
  };

  return (
    <div
      className={`flex items-center gap-3 p-3 sm:p-4 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow ${
        task.completed ? 'bg-gray-50' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
        aria-label={`标记任务 "${task.title}" 为${task.completed ? '未完成' : '已完成'}`}
      />
      <span
        className={`flex-1 text-sm sm:text-base ${
          task.completed
            ? 'line-through text-gray-500'
            : 'text-gray-900'
        }`}
      >
        {task.title}
      </span>
      <button
        onClick={handleDelete}
        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        aria-label={`删除任务 "${task.title}"`}
      >
        <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  );
}
