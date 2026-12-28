import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToggleSwitch } from '../components/ToggleSwitch';

describe('ToggleSwitch', () => {
  it('toggles its checked state and notifies the parent', () => {
    const onChange = vi.fn();
    render(<ToggleSwitch label="Dark mode" onChange={onChange} />);
    const checkbox = screen.getByRole('switch', { name: 'Dark mode' }) as HTMLInputElement;

    expect(checkbox.checked).toBe(false);
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<ToggleSwitch label="Notifications" defaultChecked />);
    expect((screen.getByRole('switch', { name: 'Notifications' }) as HTMLInputElement).checked).toBe(true);
  });
});
