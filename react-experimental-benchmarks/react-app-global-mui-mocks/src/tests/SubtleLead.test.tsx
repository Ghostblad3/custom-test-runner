import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleLead } from '../components/SubtleLead';

describe('SubtleLead', () => {
  it('renders the default text', () => {
    render(<SubtleLead />);
    expect(screen.getByText('SubtleLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
