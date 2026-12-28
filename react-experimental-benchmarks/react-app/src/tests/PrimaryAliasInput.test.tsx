import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryAliasInput } from '../components/PrimaryAliasInput';

describe('PrimaryAliasInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<PrimaryAliasInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('PrimaryAliasInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
