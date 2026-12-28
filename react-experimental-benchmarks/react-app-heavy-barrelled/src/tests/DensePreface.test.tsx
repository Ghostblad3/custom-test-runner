import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DensePreface } from '../components/DensePreface';

describe('DensePreface', () => {
  it('renders the default text', () => {
    render(<DensePreface />);
    expect(screen.getByText('DensePreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DensePreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
