import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimarySummary } from '../components/PrimarySummary';

describe('PrimarySummary', () => {
  it('renders the default text', () => {
    render(<PrimarySummary />);
    expect(screen.getByText('PrimarySummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimarySummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
