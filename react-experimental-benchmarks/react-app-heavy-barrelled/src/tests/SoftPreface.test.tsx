import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftPreface } from '../components/SoftPreface';

describe('SoftPreface', () => {
  it('renders the default text', () => {
    render(<SoftPreface />);
    expect(screen.getByText('SoftPreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftPreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
