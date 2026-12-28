import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactUsernameInput } from '../components/CompactUsernameInput';

describe('CompactUsernameInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<CompactUsernameInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('CompactUsernameInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
