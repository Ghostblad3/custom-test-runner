import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostQuote } from '../components/GhostQuote';

describe('GhostQuote', () => {
  it('renders the default text', () => {
    render(<GhostQuote />);
    expect(screen.getByText('GhostQuote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostQuote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
