import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedNewsletterCheckbox } from '../components/StackedNewsletterCheckbox';

describe('StackedNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
