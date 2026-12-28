import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtlePreface } from '../components/SubtlePreface';

describe('SubtlePreface', () => {
  it('renders the default text', () => {
    render(<SubtlePreface />);
    expect(screen.getByText('SubtlePreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtlePreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
