import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftCaption } from '../components/SoftCaption';

describe('SoftCaption', () => {
  it('renders the default text', () => {
    render(<SoftCaption />);
    expect(screen.getByText('SoftCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
