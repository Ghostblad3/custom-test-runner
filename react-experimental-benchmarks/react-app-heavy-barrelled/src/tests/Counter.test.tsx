import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Counter } from '../components/Counter';

describe('Counter', () => {
  it('starts at the initial value', () => {
    render(<Counter initial={5} />);
    expect(screen.getByText('Count: 5')).toBeTruthy();
  });

  it('increments and decrements by step', () => {
    render(<Counter step={2} />);
    fireEvent.click(screen.getByLabelText('increment'));
    fireEvent.click(screen.getByLabelText('increment'));
    expect(screen.getByText('Count: 4')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('decrement'));
    expect(screen.getByText('Count: 2')).toBeTruthy();
  });
});
