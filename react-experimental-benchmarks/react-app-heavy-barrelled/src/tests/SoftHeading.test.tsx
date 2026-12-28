import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftHeading } from '../components/SoftHeading';

describe('SoftHeading', () => {
  it('renders the default text', () => {
    render(<SoftHeading />);
    expect(screen.getByText('SoftHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
