import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedPublicCheckbox } from '../components/BorderedPublicCheckbox';

describe('BorderedPublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedPublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedPublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedPublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedPublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
