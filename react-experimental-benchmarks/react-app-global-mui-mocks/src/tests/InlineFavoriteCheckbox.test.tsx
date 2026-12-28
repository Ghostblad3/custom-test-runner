import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineFavoriteCheckbox } from '../components/InlineFavoriteCheckbox';

describe('InlineFavoriteCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineFavoriteCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineFavoriteCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineFavoriteCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineFavoriteCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
