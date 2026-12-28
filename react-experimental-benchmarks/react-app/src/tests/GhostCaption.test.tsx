import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostCaption } from '../components/GhostCaption';

describe('GhostCaption', () => {
  it('renders the default text', () => {
    render(<GhostCaption />);
    expect(screen.getByText('GhostCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
