import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedFavoriteCheckbox } from '../components/StackedFavoriteCheckbox';

describe('StackedFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
