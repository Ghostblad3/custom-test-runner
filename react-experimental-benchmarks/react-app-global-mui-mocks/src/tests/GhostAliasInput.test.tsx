import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostAliasInput } from '../components/GhostAliasInput';

describe('GhostAliasInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<GhostAliasInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('GhostAliasInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
