import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedHint } from '../components/StackedHint';

describe('StackedHint', () => {
  it('renders the default text', () => {
    render(<StackedHint />);
    expect(screen.getByText('StackedHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
