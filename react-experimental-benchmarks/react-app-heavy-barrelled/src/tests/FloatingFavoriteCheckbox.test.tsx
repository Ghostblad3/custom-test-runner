import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingFavoriteCheckbox } from '../components/FloatingFavoriteCheckbox';

describe('FloatingFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
