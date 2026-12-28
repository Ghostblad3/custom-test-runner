import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineLead } from '../components/InlineLead';

describe('InlineLead', () => {
  it('renders the default text', () => {
    render(<InlineLead />);
    expect(screen.getByText('InlineLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<InlineLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
