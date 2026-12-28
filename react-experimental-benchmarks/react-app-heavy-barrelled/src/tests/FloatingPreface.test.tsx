import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingPreface } from '../components/FloatingPreface';

describe('FloatingPreface', () => {
  it('renders the default text', () => {
    render(<FloatingPreface />);
    expect(screen.getByText('FloatingPreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingPreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
