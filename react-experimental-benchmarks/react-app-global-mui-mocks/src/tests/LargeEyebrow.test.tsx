import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeEyebrow } from '../components/LargeEyebrow';

describe('LargeEyebrow', () => {
  it('renders the default text', () => {
    render(<LargeEyebrow />);
    expect(screen.getByText('LargeEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
