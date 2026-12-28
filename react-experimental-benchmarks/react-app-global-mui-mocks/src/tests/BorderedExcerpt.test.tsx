import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedExcerpt } from '../components/BorderedExcerpt';

describe('BorderedExcerpt', () => {
  it('renders the default text', () => {
    render(<BorderedExcerpt />);
    expect(screen.getByText('BorderedExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
