import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeFootnote } from '../components/LargeFootnote';

describe('LargeFootnote', () => {
  it('renders the default text', () => {
    render(<LargeFootnote />);
    expect(screen.getByText('LargeFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
