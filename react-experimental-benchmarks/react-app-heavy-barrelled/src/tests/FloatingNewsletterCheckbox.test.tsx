import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingNewsletterCheckbox } from '../components/FloatingNewsletterCheckbox';

describe('FloatingNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
