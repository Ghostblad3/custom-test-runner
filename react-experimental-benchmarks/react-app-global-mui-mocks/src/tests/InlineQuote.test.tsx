import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineQuote } from '../components/InlineQuote';

describe('InlineQuote', () => {
  it('renders the default text', () => {
    render(<InlineQuote />);
    expect(screen.getByText('InlineQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
