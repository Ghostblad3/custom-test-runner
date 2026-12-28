import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedHeadline } from '../components/StackedHeadline';

describe('StackedHeadline', () => {
  it('renders the default text', () => {
    render(<StackedHeadline />);
    expect(screen.getByText('StackedHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
