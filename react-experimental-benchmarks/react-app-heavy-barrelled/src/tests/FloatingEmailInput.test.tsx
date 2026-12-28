import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingEmailInput } from '../components/FloatingEmailInput';

describe('FloatingEmailInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<FloatingEmailInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('FloatingEmailInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
