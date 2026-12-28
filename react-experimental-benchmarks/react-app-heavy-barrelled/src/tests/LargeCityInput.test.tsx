import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeCityInput } from '../components/LargeCityInput';

describe('LargeCityInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<LargeCityInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('LargeCityInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
