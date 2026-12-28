import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryFootnote } from '../components/PrimaryFootnote';

describe('PrimaryFootnote', () => {
  it('renders the default text', () => {
    render(<PrimaryFootnote />);
    expect(screen.getByText('PrimaryFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
