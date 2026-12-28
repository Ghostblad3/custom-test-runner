import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineNewsletterCheckbox } from '../components/InlineNewsletterCheckbox';

describe('InlineNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
