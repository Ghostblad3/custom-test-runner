import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleExcerpt } from '../components/SubtleExcerpt';

describe('SubtleExcerpt', () => {
  it('renders the default text', () => {
    render(<SubtleExcerpt />);
    expect(screen.getByText('SubtleExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
