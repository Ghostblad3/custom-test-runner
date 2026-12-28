import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeNewsletterCheckbox } from '../components/LargeNewsletterCheckbox';

describe('LargeNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
