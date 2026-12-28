import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedDownloadButton } from '../components/StackedDownloadButton';

describe('StackedDownloadButton', () => {
  it('renders its label', () => {
    render(<StackedDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
