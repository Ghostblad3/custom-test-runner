import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostUrlInput } from '../components/GhostUrlInput';

describe('GhostUrlInput', () => {
  it('updates its value and reports changes', () => {
    const onValueChange = vi.fn();
    render(<GhostUrlInput onValueChange={onValueChange} />);
    const input = screen.getByLabelText('GhostUrlInput') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(input.value).toBe('abc');
    expect(onValueChange).toHaveBeenLastCalledWith('abc');
  });
});
