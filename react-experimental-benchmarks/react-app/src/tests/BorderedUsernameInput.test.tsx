import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedUsernameInput } from '../components/BorderedUsernameInput';

describe('BorderedUsernameInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<BorderedUsernameInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('BorderedUsernameInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
