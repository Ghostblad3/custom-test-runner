import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedLead } from '../components/StackedLead';

describe('StackedLead', () => {
  it('renders the default text', () => {
    render(<StackedLead />);
    expect(screen.getByText('StackedLead')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<StackedLead text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
