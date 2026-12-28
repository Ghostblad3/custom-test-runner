import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostTagline } from '../components/GhostTagline';

describe('GhostTagline', () => {
  it('renders the default text', () => {
    render(<GhostTagline />);
    expect(screen.getByText('GhostTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
