import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingAddressInput } from '../components/FloatingAddressInput';

describe('FloatingAddressInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<FloatingAddressInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('FloatingAddressInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
