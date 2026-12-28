import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactFootnote } from '../components/CompactFootnote';

describe('CompactFootnote', () => {
  it('renders the default text', () => {
    render(<CompactFootnote />);
    expect(screen.getByText('CompactFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
