import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftHint } from '../components/SoftHint';

describe('SoftHint', () => {
  it('renders the default text', () => {
    render(<SoftHint />);
    expect(screen.getByText('SoftHint')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftHint text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
