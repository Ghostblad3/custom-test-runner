import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftFootnote } from '../components/SoftFootnote';

describe('SoftFootnote', () => {
  it('renders the default text', () => {
    render(<SoftFootnote />);
    expect(screen.getByText('SoftFootnote')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftFootnote text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
