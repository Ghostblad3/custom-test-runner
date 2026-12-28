import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeByline } from '../components/LargeByline';

describe('LargeByline', () => {
  it('renders the default text', () => {
    render(<LargeByline />);
    expect(screen.getByText('LargeByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
