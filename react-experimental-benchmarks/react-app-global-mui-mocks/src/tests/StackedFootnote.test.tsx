import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedFootnote } from '../components/StackedFootnote';

describe('StackedFootnote', () => {
  it('renders the default text', () => {
    render(<StackedFootnote />);
    expect(screen.getByText('StackedFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
