import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineCaption } from '../components/InlineCaption';

describe('InlineCaption', () => {
  it('renders the default text', () => {
    render(<InlineCaption />);
    expect(screen.getByText('InlineCaption')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineCaption text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
