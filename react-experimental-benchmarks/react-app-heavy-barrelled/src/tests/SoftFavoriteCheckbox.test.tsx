import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftFavoriteCheckbox } from '../components/SoftFavoriteCheckbox';

describe('SoftFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
