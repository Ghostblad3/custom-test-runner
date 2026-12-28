import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeTagline } from '../components/LargeTagline';

describe('LargeTagline', () => {
  it('renders the default text', () => {
    render(<LargeTagline />);
    expect(screen.getByText('LargeTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
