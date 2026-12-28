import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactSubtitle } from '../components/CompactSubtitle';

describe('CompactSubtitle', () => {
  it('renders the default text', () => {
    render(<CompactSubtitle />);
    expect(screen.getByText('CompactSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
