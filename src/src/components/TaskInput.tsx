import React, { useState, type KeyboardEvent } from 'react';
import { Plus } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

export function TaskInput(): React.ReactElement {
  const [inputValue, setInputValue] = useState('');
  const { dispatch } = useTaskContext();

  const handleSubmit = (): void => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue) {
      dispatch({ type: 'ADD_TASK', payload: { title: trimmedValue } });
      setInputValue('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="flex gap-2 w-full">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="添加新任务..."
        className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
        aria-label="新任务输入框"
      />
      <button
        onClick={handleSubmit}
        disabled={!inputValue.trim()}
        className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2 whitespace-nowrap text-sm sm:text-base"
        aria-label="添加任务"
      >
        <Plus className="w-5 h-5" />
        <span className="hidden sm:inline">添加</span>
      </button>
    </div>
  );
}
