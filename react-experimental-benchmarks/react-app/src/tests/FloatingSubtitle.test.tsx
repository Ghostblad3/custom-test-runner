import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingSubtitle } from '../components/FloatingSubtitle';

describe('FloatingSubtitle', () => {
  it('renders the default text', () => {
    render(<FloatingSubtitle />);
    expect(screen.getByText('FloatingSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
