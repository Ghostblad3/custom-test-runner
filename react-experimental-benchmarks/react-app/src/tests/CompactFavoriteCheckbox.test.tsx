import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactFavoriteCheckbox } from '../components/CompactFavoriteCheckbox';

describe('CompactFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
