import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseAddressInput } from '../components/DenseAddressInput';

describe('DenseAddressInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<DenseAddressInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('DenseAddressInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
