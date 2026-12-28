import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtlePasswordInput } from '../components/SubtlePasswordInput';

describe('SubtlePasswordInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SubtlePasswordInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SubtlePasswordInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
