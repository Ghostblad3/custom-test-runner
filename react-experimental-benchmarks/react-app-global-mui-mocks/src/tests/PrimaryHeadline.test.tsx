import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryHeadline } from '../components/PrimaryHeadline';

describe('PrimaryHeadline', () => {
  it('renders the default text', () => {
    render(<PrimaryHeadline />);
    expect(screen.getByText('PrimaryHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
