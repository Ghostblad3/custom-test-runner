import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleQuote } from '../components/SubtleQuote';

describe('SubtleQuote', () => {
  it('renders the default text', () => {
    render(<SubtleQuote />);
    expect(screen.getByText('SubtleQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
