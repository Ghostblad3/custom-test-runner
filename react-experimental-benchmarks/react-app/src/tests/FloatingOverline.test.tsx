import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingOverline } from '../components/FloatingOverline';

describe('FloatingOverline', () => {
  it('renders the default text', () => {
    render(<FloatingOverline />);
    expect(screen.getByText('FloatingOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
