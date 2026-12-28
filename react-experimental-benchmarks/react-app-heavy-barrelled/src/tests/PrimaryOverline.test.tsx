import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryOverline } from '../components/PrimaryOverline';

describe('PrimaryOverline', () => {
  it('renders the default text', () => {
    render(<PrimaryOverline />);
    expect(screen.getByText('PrimaryOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
