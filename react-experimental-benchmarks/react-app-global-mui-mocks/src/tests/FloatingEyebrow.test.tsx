import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingEyebrow } from '../components/FloatingEyebrow';

describe('FloatingEyebrow', () => {
  it('renders the default text', () => {
    render(<FloatingEyebrow />);
    expect(screen.getByText('FloatingEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
