import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryByline } from '../components/PrimaryByline';

describe('PrimaryByline', () => {
  it('renders the default text', () => {
    render(<PrimaryByline />);
    expect(screen.getByText('PrimaryByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
