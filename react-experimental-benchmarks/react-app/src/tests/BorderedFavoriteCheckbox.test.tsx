import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedFavoriteCheckbox } from '../components/BorderedFavoriteCheckbox';

describe('BorderedFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
