import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftSummary } from '../components/SoftSummary';

describe('SoftSummary', () => {
  it('renders the default text', () => {
    render(<SoftSummary />);
    expect(screen.getByText('SoftSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
