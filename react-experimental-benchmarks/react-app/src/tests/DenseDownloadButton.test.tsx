import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseDownloadButton } from '../components/DenseDownloadButton';

describe('DenseDownloadButton', () => {
  it('renders its label', () => {
    render(<DenseDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
