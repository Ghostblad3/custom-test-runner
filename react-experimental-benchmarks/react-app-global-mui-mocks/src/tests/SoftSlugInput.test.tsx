import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftSlugInput } from '../components/SoftSlugInput';

describe('SoftSlugInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SoftSlugInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SoftSlugInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
