import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeHeadline } from '../components/LargeHeadline';

describe('LargeHeadline', () => {
  it('renders the default text', () => {
    render(<LargeHeadline />);
    expect(screen.getByText('LargeHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
