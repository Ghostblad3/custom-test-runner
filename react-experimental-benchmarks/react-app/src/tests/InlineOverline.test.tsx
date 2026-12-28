import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineOverline } from '../components/InlineOverline';

describe('InlineOverline', () => {
  it('renders the default text', () => {
    render(<InlineOverline />);
    expect(screen.getByText('InlineOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
