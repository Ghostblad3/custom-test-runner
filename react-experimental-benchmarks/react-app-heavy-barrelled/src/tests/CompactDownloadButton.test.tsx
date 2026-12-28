import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactDownloadButton } from '../components/CompactDownloadButton';

describe('CompactDownloadButton', () => {
  it('renders its label', () => {
    render(<CompactDownloadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactDownloadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactDownloadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
