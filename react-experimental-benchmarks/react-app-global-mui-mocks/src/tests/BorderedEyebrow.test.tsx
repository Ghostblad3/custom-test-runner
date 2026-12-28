import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedEyebrow } from '../components/BorderedEyebrow';

describe('BorderedEyebrow', () => {
  it('renders the default text', () => {
    render(<BorderedEyebrow />);
    expect(screen.getByText('BorderedEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
