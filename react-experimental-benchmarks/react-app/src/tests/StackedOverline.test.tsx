import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedOverline } from '../components/StackedOverline';

describe('StackedOverline', () => {
  it('renders the default text', () => {
    render(<StackedOverline />);
    expect(screen.getByText('StackedOverline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedOverline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
