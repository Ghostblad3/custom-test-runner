import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryTagline } from '../components/PrimaryTagline';

describe('PrimaryTagline', () => {
  it('renders the default text', () => {
    render(<PrimaryTagline />);
    expect(screen.getByText('PrimaryTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
