import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineExcerpt } from '../components/InlineExcerpt';

describe('InlineExcerpt', () => {
  it('renders the default text', () => {
    render(<InlineExcerpt />);
    expect(screen.getByText('InlineExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
