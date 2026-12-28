import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineUploadButton } from '../components/InlineUploadButton';

describe('InlineUploadButton', () => {
  it('renders its label', () => {
    render(<InlineUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
