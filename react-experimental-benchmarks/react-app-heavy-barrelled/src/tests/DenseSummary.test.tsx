import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseSummary } from '../components/DenseSummary';

describe('DenseSummary', () => {
  it('renders the default text', () => {
    render(<DenseSummary />);
    expect(screen.getByText('DenseSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
