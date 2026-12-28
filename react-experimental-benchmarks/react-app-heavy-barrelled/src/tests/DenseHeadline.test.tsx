import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseHeadline } from '../components/DenseHeadline';

describe('DenseHeadline', () => {
  it('renders the default text', () => {
    render(<DenseHeadline />);
    expect(screen.getByText('DenseHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
