import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseFlaggedCheckbox } from '../components/DenseFlaggedCheckbox';

describe('DenseFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
