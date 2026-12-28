import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargePreface } from '../components/LargePreface';

describe('LargePreface', () => {
  it('renders the default text', () => {
    render(<LargePreface />);
    expect(screen.getByText('LargePreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargePreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
