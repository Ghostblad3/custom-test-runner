import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftNewsletterCheckbox } from '../components/SoftNewsletterCheckbox';

describe('SoftNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
