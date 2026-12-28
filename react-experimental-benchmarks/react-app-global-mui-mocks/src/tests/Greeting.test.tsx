import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Greeting } from '../components/Greeting';

describe('Greeting', () => {
  it('greets the given name', () => {
    render(<Greeting name="Ada" />);
    expect(screen.getByText('Hello, Ada!')).toBeTruthy();
  });

  it('falls back to "stranger" for empty or blank names', () => {
    render(<Greeting name="   " />);
    expect(screen.getByText('Hello, stranger!')).toBeTruthy();
  });
});
