import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftByline } from '../components/SoftByline';

describe('SoftByline', () => {
  it('renders the default text', () => {
    render(<SoftByline />);
    expect(screen.getByText('SoftByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
