import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryQuote } from '../components/PrimaryQuote';

describe('PrimaryQuote', () => {
  it('renders the default text', () => {
    render(<PrimaryQuote />);
    expect(screen.getByText('PrimaryQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
