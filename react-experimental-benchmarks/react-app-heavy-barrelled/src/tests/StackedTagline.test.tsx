import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedTagline } from '../components/StackedTagline';

describe('StackedTagline', () => {
  it('renders the default text', () => {
    render(<StackedTagline />);
    expect(screen.getByText('StackedTagline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedTagline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
