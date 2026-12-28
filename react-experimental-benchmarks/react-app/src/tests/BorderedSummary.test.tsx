import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedSummary } from '../components/BorderedSummary';

describe('BorderedSummary', () => {
  it('renders the default text', () => {
    render(<BorderedSummary />);
    expect(screen.getByText('BorderedSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
