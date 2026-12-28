import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftOverline } from '../components/SoftOverline';

describe('SoftOverline', () => {
  it('renders the default text', () => {
    render(<SoftOverline />);
    expect(screen.getByText('SoftOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
