import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineDownloadButton } from '../components/InlineDownloadButton';

describe('InlineDownloadButton', () => {
  it('renders its label', () => {
    render(<InlineDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
