import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryApiKeyInput } from '../components/PrimaryApiKeyInput';

describe('PrimaryApiKeyInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<PrimaryApiKeyInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('PrimaryApiKeyInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
