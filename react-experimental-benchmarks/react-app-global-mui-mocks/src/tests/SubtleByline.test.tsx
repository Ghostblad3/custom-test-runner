import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleByline } from '../components/SubtleByline';

describe('SubtleByline', () => {
  it('renders the default text', () => {
    render(<SubtleByline />);
    expect(screen.getByText('SubtleByline')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SubtleByline text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
