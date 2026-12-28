import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeLead } from '../components/LargeLead';

describe('LargeLead', () => {
  it('renders the default text', () => {
    render(<LargeLead />);
    expect(screen.getByText('LargeLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<LargeLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
