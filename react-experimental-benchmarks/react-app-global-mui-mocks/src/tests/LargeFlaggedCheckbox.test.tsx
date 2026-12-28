import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeFlaggedCheckbox } from '../components/LargeFlaggedCheckbox';

describe('LargeFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
