import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactSummary } from '../components/CompactSummary';

describe('CompactSummary', () => {
  it('renders the default text', () => {
    render(<CompactSummary />);
    expect(screen.getByText('CompactSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
