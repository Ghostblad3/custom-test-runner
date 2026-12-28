import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftDownloadButton } from '../components/SoftDownloadButton';

describe('SoftDownloadButton', () => {
  it('renders its label', () => {
    render(<SoftDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
