import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedExcerpt } from '../components/StackedExcerpt';

describe('StackedExcerpt', () => {
  it('renders the default text', () => {
    render(<StackedExcerpt />);
    expect(screen.getByText('StackedExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
