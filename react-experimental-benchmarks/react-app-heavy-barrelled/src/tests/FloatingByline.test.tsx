import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingByline } from '../components/FloatingByline';

describe('FloatingByline', () => {
  it('renders the default text', () => {
    render(<FloatingByline />);
    expect(screen.getByText('FloatingByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
