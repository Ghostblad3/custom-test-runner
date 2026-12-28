import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryFlaggedCheckbox } from '../components/PrimaryFlaggedCheckbox';

describe('PrimaryFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
