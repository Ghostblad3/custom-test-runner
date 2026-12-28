import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedCaption } from '../components/StackedCaption';

describe('StackedCaption', () => {
  it('renders the default text', () => {
    render(<StackedCaption />);
    expect(screen.getByText('StackedCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
