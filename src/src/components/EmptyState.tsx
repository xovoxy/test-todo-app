import React from 'react';
import { ClipboardList } from 'lucide-react';

export function EmptyState(): React.ReactElement {
  return (
    <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4 text-center">
      <div className="mb-4 p-4 bg-blue-50 rounded-full">
        <ClipboardList className="w-10 h-10 sm:w-12 sm:h-12 text-blue-500" />
      </div>
      <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
        还没有任务
      </h3>
      <p className="text-sm sm:text-base text-gray-500 max-w-xs">
        在上方输入框添加你的第一个任务，开始高效的一天吧！
      </p>
    </div>
  );
}
