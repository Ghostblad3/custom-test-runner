import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineTagline } from '../components/InlineTagline';

describe('InlineTagline', () => {
  it('renders the default text', () => {
    render(<InlineTagline />);
    expect(screen.getByText('InlineTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
