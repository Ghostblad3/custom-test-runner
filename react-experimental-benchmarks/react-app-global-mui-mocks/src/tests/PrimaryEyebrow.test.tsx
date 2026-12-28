import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryEyebrow } from '../components/PrimaryEyebrow';

describe('PrimaryEyebrow', () => {
  it('renders the default text', () => {
    render(<PrimaryEyebrow />);
    expect(screen.getByText('PrimaryEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
