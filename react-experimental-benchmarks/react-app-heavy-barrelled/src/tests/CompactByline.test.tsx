import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactByline } from '../components/CompactByline';

describe('CompactByline', () => {
  it('renders the default text', () => {
    render(<CompactByline />);
    expect(screen.getByText('CompactByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
