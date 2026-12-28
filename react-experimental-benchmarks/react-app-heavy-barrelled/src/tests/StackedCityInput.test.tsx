import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedCityInput } from '../components/StackedCityInput';

describe('StackedCityInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<StackedCityInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('StackedCityInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
