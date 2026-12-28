import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingTitleInput } from '../components/FloatingTitleInput';

describe('FloatingTitleInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<FloatingTitleInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('FloatingTitleInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
