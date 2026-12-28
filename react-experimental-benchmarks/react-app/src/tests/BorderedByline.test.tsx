import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedByline } from '../components/BorderedByline';

describe('BorderedByline', () => {
  it('renders the default text', () => {
    render(<BorderedByline />);
    expect(screen.getByText('BorderedByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
