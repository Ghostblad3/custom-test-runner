import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeHint } from '../components/LargeHint';

describe('LargeHint', () => {
  it('renders the default text', () => {
    render(<LargeHint />);
    expect(screen.getByText('LargeHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
