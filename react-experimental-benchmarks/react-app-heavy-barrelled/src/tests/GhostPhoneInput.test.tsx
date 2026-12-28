import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostPhoneInput } from '../components/GhostPhoneInput';

describe('GhostPhoneInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<GhostPhoneInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('GhostPhoneInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
