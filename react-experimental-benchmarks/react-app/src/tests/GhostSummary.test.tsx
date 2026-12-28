import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostSummary } from '../components/GhostSummary';

describe('GhostSummary', () => {
  it('renders the default text', () => {
    render(<GhostSummary />);
    expect(screen.getByText('GhostSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
