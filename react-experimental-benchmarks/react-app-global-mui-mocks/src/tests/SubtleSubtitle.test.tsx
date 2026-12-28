import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleSubtitle } from '../components/SubtleSubtitle';

describe('SubtleSubtitle', () => {
  it('renders the default text', () => {
    render(<SubtleSubtitle />);
    expect(screen.getByText('SubtleSubtitle')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleSubtitle text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
