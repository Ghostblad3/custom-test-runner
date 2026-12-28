import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactHeadline } from '../components/CompactHeadline';

describe('CompactHeadline', () => {
  it('renders the default text', () => {
    render(<CompactHeadline />);
    expect(screen.getByText('CompactHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
