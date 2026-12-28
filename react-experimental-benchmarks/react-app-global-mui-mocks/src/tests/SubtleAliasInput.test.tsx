import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleAliasInput } from '../components/SubtleAliasInput';

describe('SubtleAliasInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<SubtleAliasInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('SubtleAliasInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
