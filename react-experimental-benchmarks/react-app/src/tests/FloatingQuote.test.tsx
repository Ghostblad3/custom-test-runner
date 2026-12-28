import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingQuote } from '../components/FloatingQuote';

describe('FloatingQuote', () => {
  it('renders the default text', () => {
    render(<FloatingQuote />);
    expect(screen.getByText('FloatingQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
