import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeNoteInput } from '../components/LargeNoteInput';

describe('LargeNoteInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<LargeNoteInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('LargeNoteInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
