import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostEyebrow } from '../components/GhostEyebrow';

describe('GhostEyebrow', () => {
  it('renders the default text', () => {
    render(<GhostEyebrow />);
    expect(screen.getByText('GhostEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
