import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseExcerpt } from '../components/DenseExcerpt';

describe('DenseExcerpt', () => {
  it('renders the default text', () => {
    render(<DenseExcerpt />);
    expect(screen.getByText('DenseExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
