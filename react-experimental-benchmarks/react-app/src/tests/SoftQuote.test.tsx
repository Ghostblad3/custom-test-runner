import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftQuote } from '../components/SoftQuote';

describe('SoftQuote', () => {
  it('renders the default text', () => {
    render(<SoftQuote />);
    expect(screen.getByText('SoftQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
