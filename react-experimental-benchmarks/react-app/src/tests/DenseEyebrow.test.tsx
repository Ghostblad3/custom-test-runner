import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseEyebrow } from '../components/DenseEyebrow';

describe('DenseEyebrow', () => {
  it('renders the default text', () => {
    render(<DenseEyebrow />);
    expect(screen.getByText('DenseEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
