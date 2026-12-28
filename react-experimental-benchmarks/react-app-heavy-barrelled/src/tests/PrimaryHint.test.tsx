import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryHint } from '../components/PrimaryHint';

describe('PrimaryHint', () => {
  it('renders the default text', () => {
    render(<PrimaryHint />);
    expect(screen.getByText('PrimaryHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
