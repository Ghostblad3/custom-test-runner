import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleHint } from '../components/SubtleHint';

describe('SubtleHint', () => {
  it('renders the default text', () => {
    render(<SubtleHint />);
    expect(screen.getByText('SubtleHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
