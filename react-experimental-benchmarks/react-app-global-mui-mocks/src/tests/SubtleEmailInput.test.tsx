import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleEmailInput } from '../components/SubtleEmailInput';

describe('SubtleEmailInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SubtleEmailInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SubtleEmailInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
