import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseSubtitle } from '../components/DenseSubtitle';

describe('DenseSubtitle', () => {
  it('renders the default text', () => {
    render(<DenseSubtitle />);
    expect(screen.getByText('DenseSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
