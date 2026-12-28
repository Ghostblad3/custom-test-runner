import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlinePinnedCheckbox } from '../components/InlinePinnedCheckbox';

describe('InlinePinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlinePinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlinePinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlinePinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlinePinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
