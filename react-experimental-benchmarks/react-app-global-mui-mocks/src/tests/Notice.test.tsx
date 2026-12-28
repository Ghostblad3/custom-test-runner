import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { alertClasses } from '@mui/material/Alert';
import { Notice } from '../components/Notice';

describe('Notice', () => {
  it('renders the message with the given severity', () => {
    render(<Notice message="Saved" severity="success" />);
    const alert = screen.getByRole('alert');
    expect(alert.textContent).toContain('Saved');
    expect(alert.className).toContain(alertClasses.colorSuccess);
  });

  it('can be dismissed', () => {
    render(<Notice message="Heads up" />);
    fireEvent.click(screen.getByRole('button', { name: /close/i }));
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
