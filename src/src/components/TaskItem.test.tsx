import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskItem } from './TaskItem';
import { TaskProvider } from '../context/TaskContext';
import type { Task } from '../types/task';

describe('TaskItem', () => {
  const mockTask: Task = {
    id: '1',
    title: 'Test task',
    completed: false,
    createdAt: Date.now(),
  };

  const mockCompletedTask: Task = {
    id: '2',
    title: 'Completed task',
    completed: true,
    createdAt: Date.now(),
  };

  // Mock localStorage for tests
  beforeEach(() => {
    const localStorageMock = {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
      removeItem: vi.fn(),
    };
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true,
    });
  });

  const renderWithProvider = (task: Task) => {
    return render(
      <TaskProvider>
        <TaskItem task={task} />
      </TaskProvider>
    );
  };

  it('renders task title correctly', () => {
    renderWithProvider(mockTask);

    expect(screen.getByText('Test task')).toBeInTheDocument();
  });

  it('renders checkbox for incomplete task', () => {
    renderWithProvider(mockTask);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('renders checked checkbox for completed task', () => {
    renderWithProvider(mockCompletedTask);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('applies strikethrough style to completed task', () => {
    renderWithProvider(mockCompletedTask);

    const taskText = screen.getByText('Completed task');
    expect(taskText).toHaveClass('line-through');
  });

  it('does not apply strikethrough to incomplete task', () => {
    renderWithProvider(mockTask);

    const taskText = screen.getByText('Test task');
    expect(taskText).not.toHaveClass('line-through');
  });

  it('has delete button', () => {
    renderWithProvider(mockTask);

    expect(screen.getByLabelText(/删除任务/)).toBeInTheDocument();
  });

  it('checkbox is clickable', async () => {
    renderWithProvider(mockTask);
    const user = userEvent.setup();

    const checkbox = screen.getByRole('checkbox');

    // Checkbox should be clickable without errors
    await user.click(checkbox);
    expect(checkbox).toBeInTheDocument();
  });

  it('delete button is clickable', async () => {
    renderWithProvider(mockTask);
    const user = userEvent.setup();

    const deleteButton = screen.getByLabelText(/删除任务/);

    // Delete button should be clickable without errors
    await user.click(deleteButton);
    expect(deleteButton).toBeInTheDocument();
  });
});
