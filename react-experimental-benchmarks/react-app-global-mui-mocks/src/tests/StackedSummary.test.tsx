import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedSummary } from '../components/StackedSummary';

describe('StackedSummary', () => {
  it('renders the default text', () => {
    render(<StackedSummary />);
    expect(screen.getByText('StackedSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
