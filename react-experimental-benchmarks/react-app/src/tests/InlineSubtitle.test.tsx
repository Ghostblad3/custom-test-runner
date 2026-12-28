import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineSubtitle } from '../components/InlineSubtitle';

describe('InlineSubtitle', () => {
  it('renders the default text', () => {
    render(<InlineSubtitle />);
    expect(screen.getByText('InlineSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
