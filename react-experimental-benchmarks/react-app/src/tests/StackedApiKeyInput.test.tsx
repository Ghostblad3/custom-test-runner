import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedApiKeyInput } from '../components/StackedApiKeyInput';

describe('StackedApiKeyInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<StackedApiKeyInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('StackedApiKeyInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
