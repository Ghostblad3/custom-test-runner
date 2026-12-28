import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBox } from '../components/SearchBox';

describe('SearchBox', () => {
  it('shows typed text and reports each query', () => {
    const onSearch = vi.fn();
    render(<SearchBox onSearch={onSearch} />);
    const input = screen.getByLabelText('Search') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'react' } });

    expect(input.value).toBe('react');
    expect(onSearch).toHaveBeenLastCalledWith('react');
  });
});
