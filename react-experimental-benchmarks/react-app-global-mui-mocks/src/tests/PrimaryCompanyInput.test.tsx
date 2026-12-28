import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryCompanyInput } from '../components/PrimaryCompanyInput';

describe('PrimaryCompanyInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<PrimaryCompanyInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('PrimaryCompanyInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
