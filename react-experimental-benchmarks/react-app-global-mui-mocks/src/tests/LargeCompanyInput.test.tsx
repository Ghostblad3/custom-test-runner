import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeCompanyInput } from '../components/LargeCompanyInput';

describe('LargeCompanyInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<LargeCompanyInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('LargeCompanyInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
