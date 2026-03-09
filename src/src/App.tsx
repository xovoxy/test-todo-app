import { TaskProvider } from './context/TaskContext';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { ClipboardCheck } from 'lucide-react';
import './App.css';

function App(): React.ReactElement {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 sm:py-8 px-3 sm:px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <header className="mb-6 sm:mb-8 text-center">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
              <ClipboardCheck className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                待办事项
              </h1>
            </div>
            <p className="text-sm sm:text-base text-gray-600">
              高效管理你的每日任务
            </p>
          </header>

          {/* Main Content */}
          <main className="space-y-4 sm:space-y-6">
            {/* Input Section */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4">
              <TaskInput />
            </section>

            {/* Task List Section */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4">
              <TaskList />
            </section>
          </main>

          {/* Footer */}
          <footer className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-500">
            <p>数据自动保存到本地</p>
          </footer>
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;
