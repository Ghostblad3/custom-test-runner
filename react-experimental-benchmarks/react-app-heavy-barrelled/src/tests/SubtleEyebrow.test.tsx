import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleEyebrow } from '../components/SubtleEyebrow';

describe('SubtleEyebrow', () => {
  it('renders the default text', () => {
    render(<SubtleEyebrow />);
    expect(screen.getByText('SubtleEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
