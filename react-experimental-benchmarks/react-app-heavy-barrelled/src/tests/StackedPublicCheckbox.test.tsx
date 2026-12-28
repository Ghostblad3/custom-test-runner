import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedPublicCheckbox } from '../components/StackedPublicCheckbox';

describe('StackedPublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedPublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedPublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedPublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedPublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
