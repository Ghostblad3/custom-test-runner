import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseByline } from '../components/DenseByline';

describe('DenseByline', () => {
  it('renders the default text', () => {
    render(<DenseByline />);
    expect(screen.getByText('DenseByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
