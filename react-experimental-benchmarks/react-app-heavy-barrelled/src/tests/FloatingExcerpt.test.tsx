import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingExcerpt } from '../components/FloatingExcerpt';

describe('FloatingExcerpt', () => {
  it('renders the default text', () => {
    render(<FloatingExcerpt />);
    expect(screen.getByText('FloatingExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
