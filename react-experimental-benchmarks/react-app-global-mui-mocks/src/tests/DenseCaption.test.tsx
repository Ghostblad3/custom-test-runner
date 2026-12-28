import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseCaption } from '../components/DenseCaption';

describe('DenseCaption', () => {
  it('renders the default text', () => {
    render(<DenseCaption />);
    expect(screen.getByText('DenseCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
