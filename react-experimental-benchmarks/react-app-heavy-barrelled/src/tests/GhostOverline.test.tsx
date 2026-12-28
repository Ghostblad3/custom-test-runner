import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostOverline } from '../components/GhostOverline';

describe('GhostOverline', () => {
  it('renders the default text', () => {
    render(<GhostOverline />);
    expect(screen.getByText('GhostOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
