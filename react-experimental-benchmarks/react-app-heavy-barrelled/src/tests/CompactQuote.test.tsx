import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactQuote } from '../components/CompactQuote';

describe('CompactQuote', () => {
  it('renders the default text', () => {
    render(<CompactQuote />);
    expect(screen.getByText('CompactQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
