import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftCityInput } from '../components/SoftCityInput';

describe('SoftCityInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SoftCityInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SoftCityInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
