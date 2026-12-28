import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostFootnote } from '../components/GhostFootnote';

describe('GhostFootnote', () => {
  it('renders the default text', () => {
    render(<GhostFootnote />);
    expect(screen.getByText('GhostFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
