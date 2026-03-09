import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
};

describe('App Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
  });

  it('renders the app with header, input, and empty state', () => {
    render(<App />);

    // Header
    expect(screen.getByText('待办事项')).toBeInTheDocument();
    expect(screen.getByText('高效管理你的每日任务')).toBeInTheDocument();

    // Input
    expect(screen.getByPlaceholderText('添加新任务...')).toBeInTheDocument();
    expect(screen.getByLabelText('添加任务')).toBeInTheDocument();

    // Empty state
    expect(screen.getByText('还没有任务')).toBeInTheDocument();
  });

  it('full user flow: add task, toggle completion, delete task', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Step 1: Add a task
    const input = screen.getByPlaceholderText('添加新任务...');
    const addButton = screen.getByLabelText('添加任务');

    await user.type(input, 'Buy groceries');
    await user.click(addButton);

    // Verify task appears in the list
    await waitFor(() => {
      expect(screen.getByText('Buy groceries')).toBeInTheDocument();
    });

    // Input should be cleared
    expect(input).toHaveValue('');

    // Step 2: Toggle task completion
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);

    await waitFor(() => {
      expect(checkbox).toBeChecked();
    });

    // Verify strikethrough style is applied
    const taskText = screen.getByText('Buy groceries');
    expect(taskText).toHaveClass('line-through');

    // Step 3: Delete the task
    const deleteButton = screen.getByLabelText(/删除任务/);
    await user.click(deleteButton);

    // Verify task is removed and empty state is shown
    await waitFor(() => {
      expect(screen.queryByText('Buy groceries')).not.toBeInTheDocument();
    });

    expect(screen.getByText('还没有任务')).toBeInTheDocument();
  });

  it('adds multiple tasks and displays them in the list', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText('添加新任务...');
    const addButton = screen.getByLabelText('添加任务');

    // Add first task
    await user.type(input, 'Task 1');
    await user.click(addButton);

    // Add second task
    await user.type(input, 'Task 2');
    await user.click(addButton);

    // Add third task
    await user.type(input, 'Task 3');
    await user.click(addButton);

    // Verify all tasks are displayed
    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument();
      expect(screen.getByText('Task 2')).toBeInTheDocument();
      expect(screen.getByText('Task 3')).toBeInTheDocument();
    });

    // Verify checkboxes for all tasks
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(3);
  });

  it('persists tasks to localStorage when adding tasks', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText('添加新任务...');
    const addButton = screen.getByLabelText('添加任务');

    await user.type(input, 'Persisted task');
    await user.click(addButton);

    // Wait for task to appear
    await waitFor(() => {
      expect(screen.getByText('Persisted task')).toBeInTheDocument();
    });

    // Verify localStorage was called
    await waitFor(() => {
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'todo-app-tasks',
        expect.stringContaining('Persisted task')
      );
    });
  });

  it('loads tasks from localStorage on mount', async () => {
    const storedTasks = [
      {
        id: 'test-id-1',
        title: 'Loaded from storage',
        completed: true,
        createdAt: Date.now(),
      },
    ];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(storedTasks));

    render(<App />);

    // Verify task from localStorage is displayed
    await waitFor(() => {
      expect(screen.getByText('Loaded from storage')).toBeInTheDocument();
    });

    // Verify the checkbox is checked
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('handles Enter key to submit tasks', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText('添加新任务...');

    await user.type(input, 'Enter task');
    await user.keyboard('{Enter}');

    // Verify task is added
    await waitFor(() => {
      expect(screen.getByText('Enter task')).toBeInTheDocument();
    });

    // Input should be cleared
    expect(input).toHaveValue('');
  });

  it('does not add empty tasks', async () => {
    const user = userEvent.setup();
    render(<App />);

    const addButton = screen.getByLabelText('添加任务');

    // Button should be disabled when input is empty
    expect(addButton).toBeDisabled();

    // Try to click anyway (shouldn't add anything)
    await user.click(addButton);

    // Empty state should still be shown
    expect(screen.getByText('还没有任务')).toBeInTheDocument();
  });

  it('toggles task completion state correctly', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Add a task
    const input = screen.getByPlaceholderText('添加新任务...');
    await user.type(input, 'Toggle me');
    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(screen.getByText('Toggle me')).toBeInTheDocument();
    });

    const checkbox = screen.getByRole('checkbox');
    const taskText = screen.getByText('Toggle me');

    // Initially not completed
    expect(checkbox).not.toBeChecked();
    expect(taskText).not.toHaveClass('line-through');

    // Toggle to completed
    await user.click(checkbox);
    await waitFor(() => {
      expect(checkbox).toBeChecked();
    });
    expect(taskText).toHaveClass('line-through');

    // Toggle back to not completed
    await user.click(checkbox);
    await waitFor(() => {
      expect(checkbox).not.toBeChecked();
    });
    expect(taskText).not.toHaveClass('line-through');
  });

  it('updates localStorage when toggling task completion', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Add a task
    const input = screen.getByPlaceholderText('添加新任务...');
    await user.type(input, 'Storage toggle test');
    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(screen.getByText('Storage toggle test')).toBeInTheDocument();
    });

    // Clear previous calls
    vi.clearAllMocks();

    // Toggle the task
    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);

    // Verify localStorage was updated with completed task
    await waitFor(() => {
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'todo-app-tasks',
        expect.stringContaining('"completed":true')
      );
    });
  });

  it('updates localStorage when deleting a task', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Add a task
    const input = screen.getByPlaceholderText('添加新任务...');
    await user.type(input, 'Delete me');
    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(screen.getByText('Delete me')).toBeInTheDocument();
    });

    // Clear previous calls
    vi.clearAllMocks();

    // Delete the task
    const deleteButton = screen.getByLabelText(/删除任务/);
    await user.click(deleteButton);

    // Verify localStorage was updated (with empty array)
    await waitFor(() => {
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'todo-app-tasks',
        '[]'
      );
    });
  });
});
