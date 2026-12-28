import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedUploadButton } from '../components/StackedUploadButton';

describe('StackedUploadButton', () => {
  it('renders its label', () => {
    render(<StackedUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
