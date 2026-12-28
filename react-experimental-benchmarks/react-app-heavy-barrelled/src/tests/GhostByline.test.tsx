import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostByline } from '../components/GhostByline';

describe('GhostByline', () => {
  it('renders the default text', () => {
    render(<GhostByline />);
    expect(screen.getByText('GhostByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
