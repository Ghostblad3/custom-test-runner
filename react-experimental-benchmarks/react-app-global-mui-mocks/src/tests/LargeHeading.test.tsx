import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeHeading } from '../components/LargeHeading';

describe('LargeHeading', () => {
  it('renders the default text', () => {
    render(<LargeHeading />);
    expect(screen.getByText('LargeHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
