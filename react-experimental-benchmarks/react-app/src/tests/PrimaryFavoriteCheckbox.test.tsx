import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryFavoriteCheckbox } from '../components/PrimaryFavoriteCheckbox';

describe('PrimaryFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
