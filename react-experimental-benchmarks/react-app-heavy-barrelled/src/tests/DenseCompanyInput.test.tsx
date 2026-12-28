import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseCompanyInput } from '../components/DenseCompanyInput';

describe('DenseCompanyInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<DenseCompanyInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('DenseCompanyInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
