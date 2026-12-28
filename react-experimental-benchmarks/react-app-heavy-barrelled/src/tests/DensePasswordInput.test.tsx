import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DensePasswordInput } from '../components/DensePasswordInput';

describe('DensePasswordInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<DensePasswordInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('DensePasswordInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
