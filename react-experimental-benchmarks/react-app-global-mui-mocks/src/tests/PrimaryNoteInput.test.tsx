import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryNoteInput } from '../components/PrimaryNoteInput';

describe('PrimaryNoteInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<PrimaryNoteInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('PrimaryNoteInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
