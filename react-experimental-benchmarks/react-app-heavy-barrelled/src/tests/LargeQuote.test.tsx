import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeQuote } from '../components/LargeQuote';

describe('LargeQuote', () => {
  it('renders the default text', () => {
    render(<LargeQuote />);
    expect(screen.getByText('LargeQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
