import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostExcerpt } from '../components/GhostExcerpt';

describe('GhostExcerpt', () => {
  it('renders the default text', () => {
    render(<GhostExcerpt />);
    expect(screen.getByText('GhostExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
