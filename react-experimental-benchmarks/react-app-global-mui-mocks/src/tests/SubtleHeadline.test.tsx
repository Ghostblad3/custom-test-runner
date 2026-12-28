import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleHeadline } from '../components/SubtleHeadline';

describe('SubtleHeadline', () => {
  it('renders the default text', () => {
    render(<SubtleHeadline />);
    expect(screen.getByText('SubtleHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
