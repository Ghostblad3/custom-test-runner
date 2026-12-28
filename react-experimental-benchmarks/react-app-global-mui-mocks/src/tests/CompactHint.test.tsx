import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactHint } from '../components/CompactHint';

describe('CompactHint', () => {
  it('renders the default text', () => {
    render(<CompactHint />);
    expect(screen.getByText('CompactHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
