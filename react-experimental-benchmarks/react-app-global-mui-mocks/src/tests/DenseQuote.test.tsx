import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseQuote } from '../components/DenseQuote';

describe('DenseQuote', () => {
  it('renders the default text', () => {
    render(<DenseQuote />);
    expect(screen.getByText('DenseQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
