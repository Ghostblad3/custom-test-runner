import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleCompanyInput } from '../components/SubtleCompanyInput';

describe('SubtleCompanyInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SubtleCompanyInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SubtleCompanyInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
