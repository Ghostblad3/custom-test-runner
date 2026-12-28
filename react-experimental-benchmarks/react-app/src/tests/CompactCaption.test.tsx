import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactCaption } from '../components/CompactCaption';

describe('CompactCaption', () => {
  it('renders the default text', () => {
    render(<CompactCaption />);
    expect(screen.getByText('CompactCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
