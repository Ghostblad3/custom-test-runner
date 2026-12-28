import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DensePublicCheckbox } from '../components/DensePublicCheckbox';

describe('DensePublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DensePublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DensePublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DensePublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DensePublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
