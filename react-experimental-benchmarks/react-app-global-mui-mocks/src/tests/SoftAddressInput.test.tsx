import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftAddressInput } from '../components/SoftAddressInput';

describe('SoftAddressInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SoftAddressInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SoftAddressInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
