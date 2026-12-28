import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryLead } from '../components/PrimaryLead';

describe('PrimaryLead', () => {
  it('renders the default text', () => {
    render(<PrimaryLead />);
    expect(screen.getByText('PrimaryLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<PrimaryLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
