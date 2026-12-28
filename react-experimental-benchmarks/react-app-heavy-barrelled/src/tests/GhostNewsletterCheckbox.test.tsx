import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostNewsletterCheckbox } from '../components/GhostNewsletterCheckbox';

describe('GhostNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
