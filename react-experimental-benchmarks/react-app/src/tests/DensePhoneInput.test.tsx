import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DensePhoneInput } from '../components/DensePhoneInput';

describe('DensePhoneInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<DensePhoneInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('DensePhoneInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
