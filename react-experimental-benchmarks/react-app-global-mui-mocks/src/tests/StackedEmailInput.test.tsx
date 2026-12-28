import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedEmailInput } from '../components/StackedEmailInput';

describe('StackedEmailInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<StackedEmailInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('StackedEmailInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
