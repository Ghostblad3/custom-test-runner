import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeDownloadButton } from '../components/LargeDownloadButton';

describe('LargeDownloadButton', () => {
  it('renders its label', () => {
    render(<LargeDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
