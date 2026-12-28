import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseTagline } from '../components/DenseTagline';

describe('DenseTagline', () => {
  it('renders the default text', () => {
    render(<DenseTagline />);
    expect(screen.getByText('DenseTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
