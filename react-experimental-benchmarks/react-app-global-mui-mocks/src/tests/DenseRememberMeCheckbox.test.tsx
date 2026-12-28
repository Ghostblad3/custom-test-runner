import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseRememberMeCheckbox } from '../components/DenseRememberMeCheckbox';

describe('DenseRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
