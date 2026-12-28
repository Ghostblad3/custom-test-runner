import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingSummary } from '../components/FloatingSummary';

describe('FloatingSummary', () => {
  it('renders the default text', () => {
    render(<FloatingSummary />);
    expect(screen.getByText('FloatingSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
