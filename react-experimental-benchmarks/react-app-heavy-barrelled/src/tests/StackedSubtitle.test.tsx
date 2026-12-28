import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedSubtitle } from '../components/StackedSubtitle';

describe('StackedSubtitle', () => {
  it('renders the default text', () => {
    render(<StackedSubtitle />);
    expect(screen.getByText('StackedSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
