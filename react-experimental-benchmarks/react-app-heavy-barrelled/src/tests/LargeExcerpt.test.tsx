import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeExcerpt } from '../components/LargeExcerpt';

describe('LargeExcerpt', () => {
  it('renders the default text', () => {
    render(<LargeExcerpt />);
    expect(screen.getByText('LargeExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
