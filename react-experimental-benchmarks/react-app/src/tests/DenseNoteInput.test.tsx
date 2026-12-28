import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseNoteInput } from '../components/DenseNoteInput';

describe('DenseNoteInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<DenseNoteInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('DenseNoteInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
