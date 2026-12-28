import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeCaption } from '../components/LargeCaption';

describe('LargeCaption', () => {
  it('renders the default text', () => {
    render(<LargeCaption />);
    expect(screen.getByText('LargeCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
