import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeFavoriteCheckbox } from '../components/LargeFavoriteCheckbox';

describe('LargeFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
