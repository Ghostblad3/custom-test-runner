import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedPreface } from '../components/BorderedPreface';

describe('BorderedPreface', () => {
  it('renders the default text', () => {
    render(<BorderedPreface />);
    expect(screen.getByText('BorderedPreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedPreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
