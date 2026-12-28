import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftSubtitle } from '../components/SoftSubtitle';

describe('SoftSubtitle', () => {
  it('renders the default text', () => {
    render(<SoftSubtitle />);
    expect(screen.getByText('SoftSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
