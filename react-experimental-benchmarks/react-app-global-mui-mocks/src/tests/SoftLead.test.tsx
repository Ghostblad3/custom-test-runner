import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftLead } from '../components/SoftLead';

describe('SoftLead', () => {
  it('renders the default text', () => {
    render(<SoftLead />);
    expect(screen.getByText('SoftLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
