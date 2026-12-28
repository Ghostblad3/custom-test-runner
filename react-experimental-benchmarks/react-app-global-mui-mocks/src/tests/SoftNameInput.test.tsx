import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftNameInput } from '../components/SoftNameInput';

describe('SoftNameInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SoftNameInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SoftNameInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
