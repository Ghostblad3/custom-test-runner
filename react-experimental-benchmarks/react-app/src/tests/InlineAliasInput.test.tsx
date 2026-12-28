import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineAliasInput } from '../components/InlineAliasInput';

describe('InlineAliasInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<InlineAliasInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('InlineAliasInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
