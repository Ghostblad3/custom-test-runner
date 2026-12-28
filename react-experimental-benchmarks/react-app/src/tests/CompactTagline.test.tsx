import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactTagline } from '../components/CompactTagline';

describe('CompactTagline', () => {
  it('renders the default text', () => {
    render(<CompactTagline />);
    expect(screen.getByText('CompactTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
