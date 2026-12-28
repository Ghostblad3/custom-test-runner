import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedByline } from '../components/StackedByline';

describe('StackedByline', () => {
  it('renders the default text', () => {
    render(<StackedByline />);
    expect(screen.getByText('StackedByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
