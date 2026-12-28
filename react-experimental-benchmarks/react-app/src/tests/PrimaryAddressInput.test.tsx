import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryAddressInput } from '../components/PrimaryAddressInput';

describe('PrimaryAddressInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<PrimaryAddressInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('PrimaryAddressInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
