import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactTitleInput } from '../components/CompactTitleInput';

describe('CompactTitleInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<CompactTitleInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('CompactTitleInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
