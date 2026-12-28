import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProgressBar } from '../components/ProgressBar';

describe('ProgressBar', () => {
  it('shows the rounded percentage', () => {
    render(<ProgressBar value={42.6} />);
    expect(screen.getByText('43%')).toBeTruthy();
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('43');
  });

  it('clamps values to 0..100', () => {
    const { unmount } = render(<ProgressBar value={150} />);
    expect(screen.getByText('100%')).toBeTruthy();
    unmount();

    render(<ProgressBar value={-20} />);
    expect(screen.getByText('0%')).toBeTruthy();
  });
});
