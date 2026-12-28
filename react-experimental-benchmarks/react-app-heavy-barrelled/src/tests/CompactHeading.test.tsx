import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactHeading } from '../components/CompactHeading';

describe('CompactHeading', () => {
  it('renders the default text', () => {
    render(<CompactHeading />);
    expect(screen.getByText('CompactHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
