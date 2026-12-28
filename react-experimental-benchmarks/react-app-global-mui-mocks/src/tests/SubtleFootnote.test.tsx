import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleFootnote } from '../components/SubtleFootnote';

describe('SubtleFootnote', () => {
  it('renders the default text', () => {
    render(<SubtleFootnote />);
    expect(screen.getByText('SubtleFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
