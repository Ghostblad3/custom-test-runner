import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingHeadline } from '../components/FloatingHeadline';

describe('FloatingHeadline', () => {
  it('renders the default text', () => {
    render(<FloatingHeadline />);
    expect(screen.getByText('FloatingHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
