import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseSlugInput } from '../components/DenseSlugInput';

describe('DenseSlugInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<DenseSlugInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('DenseSlugInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
