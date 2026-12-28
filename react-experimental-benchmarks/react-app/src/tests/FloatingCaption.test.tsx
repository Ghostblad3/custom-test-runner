import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingCaption } from '../components/FloatingCaption';

describe('FloatingCaption', () => {
  it('renders the default text', () => {
    render(<FloatingCaption />);
    expect(screen.getByText('FloatingCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
