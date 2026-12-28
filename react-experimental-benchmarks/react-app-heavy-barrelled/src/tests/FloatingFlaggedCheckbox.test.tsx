import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingFlaggedCheckbox } from '../components/FloatingFlaggedCheckbox';

describe('FloatingFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
