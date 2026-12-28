import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostHint } from '../components/GhostHint';

describe('GhostHint', () => {
  it('renders the default text', () => {
    render(<GhostHint />);
    expect(screen.getByText('GhostHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
