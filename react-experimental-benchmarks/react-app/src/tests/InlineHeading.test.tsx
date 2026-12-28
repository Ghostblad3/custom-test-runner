import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineHeading } from '../components/InlineHeading';

describe('InlineHeading', () => {
  it('renders the default text', () => {
    render(<InlineHeading />);
    expect(screen.getByText('InlineHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
