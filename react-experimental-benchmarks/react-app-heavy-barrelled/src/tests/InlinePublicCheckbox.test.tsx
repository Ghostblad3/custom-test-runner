import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlinePublicCheckbox } from '../components/InlinePublicCheckbox';

describe('InlinePublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlinePublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlinePublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlinePublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlinePublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
