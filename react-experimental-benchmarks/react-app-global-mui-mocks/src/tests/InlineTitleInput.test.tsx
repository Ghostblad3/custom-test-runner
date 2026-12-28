import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineTitleInput } from '../components/InlineTitleInput';

describe('InlineTitleInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<InlineTitleInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('InlineTitleInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
