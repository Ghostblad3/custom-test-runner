import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineEyebrow } from '../components/InlineEyebrow';

describe('InlineEyebrow', () => {
  it('renders the default text', () => {
    render(<InlineEyebrow />);
    expect(screen.getByText('InlineEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
