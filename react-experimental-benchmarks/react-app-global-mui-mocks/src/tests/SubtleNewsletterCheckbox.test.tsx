import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleNewsletterCheckbox } from '../components/SubtleNewsletterCheckbox';

describe('SubtleNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
