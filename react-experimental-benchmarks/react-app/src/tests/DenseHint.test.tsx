import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseHint } from '../components/DenseHint';

describe('DenseHint', () => {
  it('renders the default text', () => {
    render(<DenseHint />);
    expect(screen.getByText('DenseHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
