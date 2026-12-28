import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingHint } from '../components/FloatingHint';

describe('FloatingHint', () => {
  it('renders the default text', () => {
    render(<FloatingHint />);
    expect(screen.getByText('FloatingHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
