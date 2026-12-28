import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactNewsletterCheckbox } from '../components/CompactNewsletterCheckbox';

describe('CompactNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
