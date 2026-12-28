import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryPreface } from '../components/PrimaryPreface';

describe('PrimaryPreface', () => {
  it('renders the default text', () => {
    render(<PrimaryPreface />);
    expect(screen.getByText('PrimaryPreface')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryPreface text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
