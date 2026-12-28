import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeSummary } from '../components/LargeSummary';

describe('LargeSummary', () => {
  it('renders the default text', () => {
    render(<LargeSummary />);
    expect(screen.getByText('LargeSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
