import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleHeading } from '../components/SubtleHeading';

describe('SubtleHeading', () => {
  it('renders the default text', () => {
    render(<SubtleHeading />);
    expect(screen.getByText('SubtleHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
