import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedEyebrow } from '../components/StackedEyebrow';

describe('StackedEyebrow', () => {
  it('renders the default text', () => {
    render(<StackedEyebrow />);
    expect(screen.getByText('StackedEyebrow')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedEyebrow text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
