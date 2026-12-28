import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedQuote } from '../components/BorderedQuote';

describe('BorderedQuote', () => {
  it('renders the default text', () => {
    render(<BorderedQuote />);
    expect(screen.getByText('BorderedQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
