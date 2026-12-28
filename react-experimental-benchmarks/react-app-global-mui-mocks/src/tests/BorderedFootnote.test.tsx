import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedFootnote } from '../components/BorderedFootnote';

describe('BorderedFootnote', () => {
  it('renders the default text', () => {
    render(<BorderedFootnote />);
    expect(screen.getByText('BorderedFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
