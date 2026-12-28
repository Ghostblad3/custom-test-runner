import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingDownloadButton } from '../components/FloatingDownloadButton';

describe('FloatingDownloadButton', () => {
  it('renders its label', () => {
    render(<FloatingDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
