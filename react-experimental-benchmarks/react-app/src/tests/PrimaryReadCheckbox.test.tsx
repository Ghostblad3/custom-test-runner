import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryReadCheckbox } from '../components/PrimaryReadCheckbox';

describe('PrimaryReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
