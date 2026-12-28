import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleSummary } from '../components/SubtleSummary';

describe('SubtleSummary', () => {
  it('renders the default text', () => {
    render(<SubtleSummary />);
    expect(screen.getByText('SubtleSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
