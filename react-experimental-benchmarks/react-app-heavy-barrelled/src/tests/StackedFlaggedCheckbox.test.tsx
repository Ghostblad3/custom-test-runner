import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedFlaggedCheckbox } from '../components/StackedFlaggedCheckbox';

describe('StackedFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
