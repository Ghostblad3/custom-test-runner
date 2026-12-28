import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedQuote } from '../components/StackedQuote';

describe('StackedQuote', () => {
  it('renders the default text', () => {
    render(<StackedQuote />);
    expect(screen.getByText('StackedQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
