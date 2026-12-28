import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedNewsletterCheckbox } from '../components/BorderedNewsletterCheckbox';

describe('BorderedNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
