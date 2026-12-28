import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoList } from '../components/TodoList';

describe('TodoList', () => {
  it('adds a trimmed todo and clears the input', () => {
    render(<TodoList />);
    const input = screen.getByLabelText('New todo') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '  buy milk  ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getByText('buy milk')).toBeTruthy();
    expect(input.value).toBe('');
  });

  it('ignores blank input', () => {
    render(<TodoList />);
    fireEvent.change(screen.getByLabelText('New todo'), { target: { value: '   ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('deletes a todo', () => {
    render(<TodoList initialItems={['a', 'b']} />);
    fireEvent.click(screen.getByLabelText('delete a'));
    expect(screen.queryByText('a')).toBeNull();
    expect(screen.getByText('b')).toBeTruthy();
  });
});
