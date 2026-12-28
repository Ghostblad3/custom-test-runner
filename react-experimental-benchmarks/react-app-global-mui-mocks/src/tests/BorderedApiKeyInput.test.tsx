import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedApiKeyInput } from '../components/BorderedApiKeyInput';

describe('BorderedApiKeyInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<BorderedApiKeyInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('BorderedApiKeyInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
