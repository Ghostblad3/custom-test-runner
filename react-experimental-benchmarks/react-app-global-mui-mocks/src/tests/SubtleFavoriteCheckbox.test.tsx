import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleFavoriteCheckbox } from '../components/SubtleFavoriteCheckbox';

describe('SubtleFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
