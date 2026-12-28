import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftHeadline } from '../components/SoftHeadline';

describe('SoftHeadline', () => {
  it('renders the default text', () => {
    render(<SoftHeadline />);
    expect(screen.getByText('SoftHeadline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftHeadline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
