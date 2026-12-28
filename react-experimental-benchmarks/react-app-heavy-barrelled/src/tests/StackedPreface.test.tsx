import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedPreface } from '../components/StackedPreface';

describe('StackedPreface', () => {
  it('renders the default text', () => {
    render(<StackedPreface />);
    expect(screen.getByText('StackedPreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedPreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
