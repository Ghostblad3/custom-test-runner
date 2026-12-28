import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeSubtitle } from '../components/LargeSubtitle';

describe('LargeSubtitle', () => {
  it('renders the default text', () => {
    render(<LargeSubtitle />);
    expect(screen.getByText('LargeSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
