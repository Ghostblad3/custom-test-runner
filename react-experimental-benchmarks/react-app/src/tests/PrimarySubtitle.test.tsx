import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimarySubtitle } from '../components/PrimarySubtitle';

describe('PrimarySubtitle', () => {
  it('renders the default text', () => {
    render(<PrimarySubtitle />);
    expect(screen.getByText('PrimarySubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimarySubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
