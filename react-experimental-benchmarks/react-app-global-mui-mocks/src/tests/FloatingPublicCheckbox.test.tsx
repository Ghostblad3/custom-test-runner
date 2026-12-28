import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingPublicCheckbox } from '../components/FloatingPublicCheckbox';

describe('FloatingPublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingPublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingPublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingPublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingPublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
