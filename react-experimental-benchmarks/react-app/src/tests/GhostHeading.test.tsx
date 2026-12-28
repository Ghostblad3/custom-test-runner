import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostHeading } from '../components/GhostHeading';

describe('GhostHeading', () => {
  it('renders the default text', () => {
    render(<GhostHeading />);
    expect(screen.getByText('GhostHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
