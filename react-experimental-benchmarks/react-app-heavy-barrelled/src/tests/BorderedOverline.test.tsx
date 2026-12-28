import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedOverline } from '../components/BorderedOverline';

describe('BorderedOverline', () => {
  it('renders the default text', () => {
    render(<BorderedOverline />);
    expect(screen.getByText('BorderedOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
