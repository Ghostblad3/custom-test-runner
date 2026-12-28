import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingLead } from '../components/FloatingLead';

describe('FloatingLead', () => {
  it('renders the default text', () => {
    render(<FloatingLead />);
    expect(screen.getByText('FloatingLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<FloatingLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
