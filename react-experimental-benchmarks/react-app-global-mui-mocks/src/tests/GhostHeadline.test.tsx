import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostHeadline } from '../components/GhostHeadline';

describe('GhostHeadline', () => {
  it('renders the default text', () => {
    render(<GhostHeadline />);
    expect(screen.getByText('GhostHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
