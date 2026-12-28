import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineTermsCheckbox } from '../components/InlineTermsCheckbox';

describe('InlineTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
