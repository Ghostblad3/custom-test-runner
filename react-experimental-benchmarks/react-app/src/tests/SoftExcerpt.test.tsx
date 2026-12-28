import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftExcerpt } from '../components/SoftExcerpt';

describe('SoftExcerpt', () => {
  it('renders the default text', () => {
    render(<SoftExcerpt />);
    expect(screen.getByText('SoftExcerpt')).toBeTruthy();
  });

  it('renders the given text', () => {
    render(<SoftExcerpt text="custom" />);
    expect(screen.getByText('custom')).toBeTruthy();
  });
});
