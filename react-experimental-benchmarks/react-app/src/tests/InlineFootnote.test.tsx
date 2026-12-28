import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineFootnote } from '../components/InlineFootnote';

describe('InlineFootnote', () => {
  it('renders the default text', () => {
    render(<InlineFootnote />);
    expect(screen.getByText('InlineFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
