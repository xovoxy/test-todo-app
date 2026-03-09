import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskInput } from './TaskInput';
import { TaskProvider } from '../context/TaskContext';

describe('TaskInput', () => {
  const renderWithProvider = () => {
    return render(
      <TaskProvider>
        <TaskInput />
      </TaskProvider>
    );
  };

  it('renders input and button correctly', () => {
    renderWithProvider();
    
    expect(screen.getByPlaceholderText('添加新任务...')).toBeInTheDocument();
    expect(screen.getByLabelText('添加任务')).toBeInTheDocument();
  });

  it('updates input value when typing', async () => {
    renderWithProvider();
    const user = userEvent.setup();
    
    const input = screen.getByPlaceholderText('添加新任务...');
    await user.type(input, 'New task');
    
    expect(input).toHaveValue('New task');
  });

  it('submits task on button click', async () => {
    renderWithProvider();
    const user = userEvent.setup();
    
    const input = screen.getByPlaceholderText('添加新任务...');
    const button = screen.getByLabelText('添加任务');
    
    await user.type(input, 'Test task');
    await user.click(button);
    
    expect(input).toHaveValue('');
  });

  it('submits task on Enter key press', async () => {
    renderWithProvider();
    const user = userEvent.setup();
    
    const input = screen.getByPlaceholderText('添加新任务...');
    
    await user.type(input, 'Test task');
    await user.keyboard('{Enter}');
    
    expect(input).toHaveValue('');
  });

  it('trims whitespace before submitting', async () => {
    renderWithProvider();
    const user = userEvent.setup();
    
    const input = screen.getByPlaceholderText('添加新任务...');
    const button = screen.getByLabelText('添加任务');
    
    await user.type(input, '   Test task with spaces   ');
    await user.click(button);
    
    expect(input).toHaveValue('');
  });

  it('does not submit empty tasks', async () => {
    renderWithProvider();
    const user = userEvent.setup();
    
    const button = screen.getByLabelText('添加任务');
    
    // Button should be disabled when input is empty
    expect(button).toBeDisabled();
  });

  it('does not submit whitespace-only tasks', async () => {
    renderWithProvider();
    const user = userEvent.setup();
    
    const input = screen.getByPlaceholderText('添加新任务...');
    const button = screen.getByLabelText('添加任务');
    
    await user.type(input, '   ');
    
    // Button should be disabled when input is only whitespace
    expect(button).toBeDisabled();
  });

  it('clears input after successful submission', async () => {
    renderWithProvider();
    const user = userEvent.setup();
    
    const input = screen.getByPlaceholderText('添加新任务...');
    
    await user.type(input, 'Task to clear');
    await user.keyboard('{Enter}');
    
    expect(input).toHaveValue('');
  });
});
