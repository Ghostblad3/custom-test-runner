import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseFavoriteCheckbox } from '../components/DenseFavoriteCheckbox';

describe('DenseFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
