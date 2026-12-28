import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingHeading } from '../components/FloatingHeading';

describe('FloatingHeading', () => {
  it('renders the default text', () => {
    render(<FloatingHeading />);
    expect(screen.getByText('FloatingHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
