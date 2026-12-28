import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactNameInput } from '../components/CompactNameInput';

describe('CompactNameInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<CompactNameInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('CompactNameInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
