import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleCaption } from '../components/SubtleCaption';

describe('SubtleCaption', () => {
  it('renders the default text', () => {
    render(<SubtleCaption />);
    expect(screen.getByText('SubtleCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
