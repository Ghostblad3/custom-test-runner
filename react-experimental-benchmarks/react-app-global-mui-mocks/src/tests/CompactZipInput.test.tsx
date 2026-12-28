import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactZipInput } from '../components/CompactZipInput';

describe('CompactZipInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<CompactZipInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('CompactZipInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
