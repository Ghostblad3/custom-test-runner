import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineSummary } from '../components/InlineSummary';

describe('InlineSummary', () => {
  it('renders the default text', () => {
    render(<InlineSummary />);
    expect(screen.getByText('InlineSummary')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineSummary text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
