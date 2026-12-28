import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtlePhoneInput } from '../components/SubtlePhoneInput';

describe('SubtlePhoneInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SubtlePhoneInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SubtlePhoneInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
