import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedHeadline } from '../components/BorderedHeadline';

describe('BorderedHeadline', () => {
  it('renders the default text', () => {
    render(<BorderedHeadline />);
    expect(screen.getByText('BorderedHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
