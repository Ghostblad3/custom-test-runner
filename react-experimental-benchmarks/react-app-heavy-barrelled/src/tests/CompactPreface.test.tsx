import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactPreface } from '../components/CompactPreface';

describe('CompactPreface', () => {
  it('renders the default text', () => {
    render(<CompactPreface />);
    expect(screen.getByText('CompactPreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactPreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
