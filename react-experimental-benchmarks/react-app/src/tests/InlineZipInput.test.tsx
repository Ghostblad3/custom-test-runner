import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineZipInput } from '../components/InlineZipInput';

describe('InlineZipInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<InlineZipInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('InlineZipInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
