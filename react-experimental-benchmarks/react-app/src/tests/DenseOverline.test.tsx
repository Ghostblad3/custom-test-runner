import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseOverline } from '../components/DenseOverline';

describe('DenseOverline', () => {
  it('renders the default text', () => {
    render(<DenseOverline />);
    expect(screen.getByText('DenseOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
