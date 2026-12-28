import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedLead } from '../components/BorderedLead';

describe('BorderedLead', () => {
  it('renders the default text', () => {
    render(<BorderedLead />);
    expect(screen.getByText('BorderedLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<BorderedLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
