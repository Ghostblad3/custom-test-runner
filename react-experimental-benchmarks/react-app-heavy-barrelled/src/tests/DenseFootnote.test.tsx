import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseFootnote } from '../components/DenseFootnote';

describe('DenseFootnote', () => {
  it('renders the default text', () => {
    render(<DenseFootnote />);
    expect(screen.getByText('DenseFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
