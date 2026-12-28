import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedCityInput } from '../components/BorderedCityInput';

describe('BorderedCityInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<BorderedCityInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('BorderedCityInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
