import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineHint } from '../components/InlineHint';

describe('InlineHint', () => {
  it('renders the default text', () => {
    render(<InlineHint />);
    expect(screen.getByText('InlineHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
