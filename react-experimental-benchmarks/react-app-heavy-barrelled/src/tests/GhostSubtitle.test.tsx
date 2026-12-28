import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostSubtitle } from '../components/GhostSubtitle';

describe('GhostSubtitle', () => {
  it('renders the default text', () => {
    render(<GhostSubtitle />);
    expect(screen.getByText('GhostSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
