import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedCaption } from '../components/BorderedCaption';

describe('BorderedCaption', () => {
  it('renders the default text', () => {
    render(<BorderedCaption />);
    expect(screen.getByText('BorderedCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
