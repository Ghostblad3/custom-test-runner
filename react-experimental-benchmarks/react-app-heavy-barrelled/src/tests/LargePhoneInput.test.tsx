import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargePhoneInput } from '../components/LargePhoneInput';

describe('LargePhoneInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<LargePhoneInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('LargePhoneInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
