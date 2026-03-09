import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskItem } from './TaskItem';
import type { Task } from '../types/task';

// Mock the TaskContext
vi.mock('../context/TaskContext', () => ({
  useTaskContext: () => ({
    state: {
      tasks: [
        { id: '1', title: 'Test task', completed: false, createdAt: Date.now() },
        { id: '2', title: 'Completed task', completed: true, createdAt: Date.now() }
      ]
    },
    dispatch: vi.fn()
  })
}));

describe('TaskItem', () => {
  it('renders task title correctly', () => {
    render(<TaskItem taskId="1" />);
    
    expect(screen.getByText('Test task')).toBeInTheDocument();
  });

  it('renders checkbox for incomplete task', () => {
    render(<TaskItem taskId="1" />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('renders checked checkbox for completed task', () => {
    render(<TaskItem taskId="2" />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('applies strikethrough style to completed task', () => {
    render(<TaskItem taskId="2" />);
    
    const taskText = screen.getByText('Completed task');
    expect(taskText).toHaveClass('line-through');
  });

  it('does not apply strikethrough to incomplete task', () => {
    render(<TaskItem taskId="1" />);
    
    const taskText = screen.getByText('Test task');
    expect(taskText).not.toHaveClass('line-through');
  });

  it('has delete button', () => {
    render(<TaskItem taskId="1" />);
    
    expect(screen.getByLabelText(/删除任务/)).toBeInTheDocument();
  });

  it('checkbox is clickable', async () => {
    const user = userEvent.setup();
    render(<TaskItem taskId="1" />);
    
    const checkbox = screen.getByRole('checkbox');
    
    // Checkbox should be clickable without errors
    await user.click(checkbox);
    
    // The component should still be rendered
    expect(screen.getByText('Test task')).toBeInTheDocument();
  });

  it('delete button is clickable', async () => {
    const user = userEvent.setup();
    render(<TaskItem taskId="1" />);
    
    const deleteButton = screen.getByLabelText(/删除任务/);
    
    // Delete button should be clickable without errors
    await user.click(deleteButton);
    
    // The component should still be rendered
    expect(screen.getByText('Test task')).toBeInTheDocument();
  });
});
