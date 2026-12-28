import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineByline } from '../components/InlineByline';

describe('InlineByline', () => {
  it('renders the default text', () => {
    render(<InlineByline />);
    expect(screen.getByText('InlineByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
