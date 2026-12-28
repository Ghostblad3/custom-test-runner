import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedHeading } from '../components/BorderedHeading';

describe('BorderedHeading', () => {
  it('renders the default text', () => {
    render(<BorderedHeading />);
    expect(screen.getByText('BorderedHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
