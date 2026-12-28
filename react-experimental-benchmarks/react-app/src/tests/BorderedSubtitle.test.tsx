import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedSubtitle } from '../components/BorderedSubtitle';

describe('BorderedSubtitle', () => {
  it('renders the default text', () => {
    render(<BorderedSubtitle />);
    expect(screen.getByText('BorderedSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
