import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlinePreface } from '../components/InlinePreface';

describe('InlinePreface', () => {
  it('renders the default text', () => {
    render(<InlinePreface />);
    expect(screen.getByText('InlinePreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlinePreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
