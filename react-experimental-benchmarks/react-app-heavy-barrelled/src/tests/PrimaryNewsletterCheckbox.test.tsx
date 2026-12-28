import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryNewsletterCheckbox } from '../components/PrimaryNewsletterCheckbox';

describe('PrimaryNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
