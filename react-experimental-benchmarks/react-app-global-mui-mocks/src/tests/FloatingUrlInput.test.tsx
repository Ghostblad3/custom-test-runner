import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingUrlInput } from '../components/FloatingUrlInput';

describe('FloatingUrlInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<FloatingUrlInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('FloatingUrlInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
