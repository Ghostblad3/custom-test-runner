import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftEyebrow } from '../components/SoftEyebrow';

describe('SoftEyebrow', () => {
  it('renders the default text', () => {
    render(<SoftEyebrow />);
    expect(screen.getByText('SoftEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
