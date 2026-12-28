import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostApiKeyInput } from '../components/GhostApiKeyInput';

describe('GhostApiKeyInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<GhostApiKeyInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('GhostApiKeyInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
