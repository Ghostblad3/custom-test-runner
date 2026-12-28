import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseHeading } from '../components/DenseHeading';

describe('DenseHeading', () => {
  it('renders the default text', () => {
    render(<DenseHeading />);
    expect(screen.getByText('DenseHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
