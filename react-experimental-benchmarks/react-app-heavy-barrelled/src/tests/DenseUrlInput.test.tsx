import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseUrlInput } from '../components/DenseUrlInput';

describe('DenseUrlInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<DenseUrlInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('DenseUrlInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
