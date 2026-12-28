import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryExcerpt } from '../components/PrimaryExcerpt';

describe('PrimaryExcerpt', () => {
  it('renders the default text', () => {
    render(<PrimaryExcerpt />);
    expect(screen.getByText('PrimaryExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
