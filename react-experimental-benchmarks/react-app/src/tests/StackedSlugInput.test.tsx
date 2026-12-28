import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedSlugInput } from '../components/StackedSlugInput';

describe('StackedSlugInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<StackedSlugInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('StackedSlugInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
