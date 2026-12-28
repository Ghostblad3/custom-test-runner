import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactLead } from '../components/CompactLead';

describe('CompactLead', () => {
  it('renders the default text', () => {
    render(<CompactLead />);
    expect(screen.getByText('CompactLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<CompactLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
