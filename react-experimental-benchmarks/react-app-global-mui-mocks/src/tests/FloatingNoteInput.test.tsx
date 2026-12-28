import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingNoteInput } from '../components/FloatingNoteInput';

describe('FloatingNoteInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<FloatingNoteInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('FloatingNoteInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
