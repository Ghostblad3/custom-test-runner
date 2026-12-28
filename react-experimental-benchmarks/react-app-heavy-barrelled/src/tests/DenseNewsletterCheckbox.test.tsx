import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseNewsletterCheckbox } from '../components/DenseNewsletterCheckbox';

describe('DenseNewsletterCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseNewsletterCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseNewsletterCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseNewsletterCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseNewsletterCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
