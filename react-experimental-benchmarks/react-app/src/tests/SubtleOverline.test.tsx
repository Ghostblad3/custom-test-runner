import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleOverline } from '../components/SubtleOverline';

describe('SubtleOverline', () => {
  it('renders the default text', () => {
    render(<SubtleOverline />);
    expect(screen.getByText('SubtleOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
