import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineEmailInput } from '../components/InlineEmailInput';

describe('InlineEmailInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<InlineEmailInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('InlineEmailInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
