import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineCityInput } from '../components/InlineCityInput';

describe('InlineCityInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<InlineCityInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('InlineCityInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
