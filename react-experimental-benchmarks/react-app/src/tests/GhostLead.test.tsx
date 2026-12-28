import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostLead } from '../components/GhostLead';

describe('GhostLead', () => {
  it('renders the default text', () => {
    render(<GhostLead />);
    expect(screen.getByText('GhostLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<GhostLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
