import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedAddressInput } from '../components/BorderedAddressInput';

describe('BorderedAddressInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<BorderedAddressInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('BorderedAddressInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
