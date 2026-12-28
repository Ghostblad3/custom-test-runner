import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedHint } from '../components/BorderedHint';

describe('BorderedHint', () => {
  it('renders the default text', () => {
    render(<BorderedHint />);
    expect(screen.getByText('BorderedHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
