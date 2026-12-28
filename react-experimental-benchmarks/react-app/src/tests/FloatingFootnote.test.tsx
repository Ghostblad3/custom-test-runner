import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingFootnote } from '../components/FloatingFootnote';

describe('FloatingFootnote', () => {
  it('renders the default text', () => {
    render(<FloatingFootnote />);
    expect(screen.getByText('FloatingFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
