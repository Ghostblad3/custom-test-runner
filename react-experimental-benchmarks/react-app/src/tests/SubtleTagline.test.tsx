import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleTagline } from '../components/SubtleTagline';

describe('SubtleTagline', () => {
  it('renders the default text', () => {
    render(<SubtleTagline />);
    expect(screen.getByText('SubtleTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
