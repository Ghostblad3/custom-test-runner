import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactEyebrow } from '../components/CompactEyebrow';

describe('CompactEyebrow', () => {
  it('renders the default text', () => {
    render(<CompactEyebrow />);
    expect(screen.getByText('CompactEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
