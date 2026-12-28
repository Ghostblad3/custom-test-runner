import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftAliasInput } from '../components/SoftAliasInput';

describe('SoftAliasInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SoftAliasInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SoftAliasInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
