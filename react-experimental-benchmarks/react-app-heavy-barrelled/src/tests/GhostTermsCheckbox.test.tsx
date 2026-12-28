import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostTermsCheckbox } from '../components/GhostTermsCheckbox';

describe('GhostTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
