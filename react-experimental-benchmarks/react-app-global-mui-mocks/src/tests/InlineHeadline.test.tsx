import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineHeadline } from '../components/InlineHeadline';

describe('InlineHeadline', () => {
  it('renders the default text', () => {
    render(<InlineHeadline />);
    expect(screen.getByText('InlineHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
