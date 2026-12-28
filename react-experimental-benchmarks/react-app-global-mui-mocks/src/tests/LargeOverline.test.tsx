import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeOverline } from '../components/LargeOverline';

describe('LargeOverline', () => {
  it('renders the default text', () => {
    render(<LargeOverline />);
    expect(screen.getByText('LargeOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
