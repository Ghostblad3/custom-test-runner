import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostPreface } from '../components/GhostPreface';

describe('GhostPreface', () => {
  it('renders the default text', () => {
    render(<GhostPreface />);
    expect(screen.getByText('GhostPreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostPreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
