import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactOverline } from '../components/CompactOverline';

describe('CompactOverline', () => {
  it('renders the default text', () => {
    render(<CompactOverline />);
    expect(screen.getByText('CompactOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
