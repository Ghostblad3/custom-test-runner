import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedZipInput } from '../components/BorderedZipInput';

describe('BorderedZipInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<BorderedZipInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('BorderedZipInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
