import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostRememberMeCheckbox } from '../components/GhostRememberMeCheckbox';

describe('GhostRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
