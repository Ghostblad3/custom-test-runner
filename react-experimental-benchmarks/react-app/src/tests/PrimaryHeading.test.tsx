import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryHeading } from '../components/PrimaryHeading';

describe('PrimaryHeading', () => {
  it('renders the default text', () => {
    render(<PrimaryHeading />);
    expect(screen.getByText('PrimaryHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
