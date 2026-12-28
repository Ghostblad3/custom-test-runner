import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeZipInput } from '../components/LargeZipInput';

describe('LargeZipInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<LargeZipInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('LargeZipInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
