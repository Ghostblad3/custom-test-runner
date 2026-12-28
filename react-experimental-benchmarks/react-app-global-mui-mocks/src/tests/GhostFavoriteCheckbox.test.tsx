import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostFavoriteCheckbox } from '../components/GhostFavoriteCheckbox';

describe('GhostFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
