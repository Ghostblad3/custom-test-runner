import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftTagline } from '../components/SoftTagline';

describe('SoftTagline', () => {
  it('renders the default text', () => {
    render(<SoftTagline />);
    expect(screen.getByText('SoftTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
