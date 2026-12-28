import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedHeading } from '../components/StackedHeading';

describe('StackedHeading', () => {
  it('renders the default text', () => {
    render(<StackedHeading />);
    expect(screen.getByText('StackedHeading')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedHeading text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
