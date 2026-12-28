import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryDownloadButton } from '../components/PrimaryDownloadButton';

describe('PrimaryDownloadButton', () => {
  it('renders its label', () => {
    render(<PrimaryDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
