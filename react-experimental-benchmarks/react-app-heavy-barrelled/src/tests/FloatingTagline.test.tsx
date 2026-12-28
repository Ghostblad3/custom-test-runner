import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingTagline } from '../components/FloatingTagline';

describe('FloatingTagline', () => {
  it('renders the default text', () => {
    render(<FloatingTagline />);
    expect(screen.getByText('FloatingTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
