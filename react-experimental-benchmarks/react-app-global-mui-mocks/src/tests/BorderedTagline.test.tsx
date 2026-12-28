import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedTagline } from '../components/BorderedTagline';

describe('BorderedTagline', () => {
  it('renders the default text', () => {
    render(<BorderedTagline />);
    expect(screen.getByText('BorderedTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
