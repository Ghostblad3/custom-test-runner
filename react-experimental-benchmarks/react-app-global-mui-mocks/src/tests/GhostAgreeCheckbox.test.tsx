import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostAgreeCheckbox } from '../components/GhostAgreeCheckbox';

describe('GhostAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
