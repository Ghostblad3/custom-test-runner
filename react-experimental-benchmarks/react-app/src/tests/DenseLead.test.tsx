import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseLead } from '../components/DenseLead';

describe('DenseLead', () => {
  it('renders the default text', () => {
    render(<DenseLead />);
    expect(screen.getByText('DenseLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<DenseLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
