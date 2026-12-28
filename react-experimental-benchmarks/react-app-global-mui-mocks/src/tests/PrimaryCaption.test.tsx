import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryCaption } from '../components/PrimaryCaption';

describe('PrimaryCaption', () => {
  it('renders the default text', () => {
    render(<PrimaryCaption />);
    expect(screen.getByText('PrimaryCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
