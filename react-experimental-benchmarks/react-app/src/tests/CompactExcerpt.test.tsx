import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactExcerpt } from '../components/CompactExcerpt';

describe('CompactExcerpt', () => {
  it('renders the default text', () => {
    render(<CompactExcerpt />);
    expect(screen.getByText('CompactExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
