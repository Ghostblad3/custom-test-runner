import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RatingInput } from '../components/RatingInput';

describe('RatingInput', () => {
  it('reports the selected rating', () => {
    const onChange = vi.fn();
    render(<RatingInput label="Quality" onChange={onChange} />);

    fireEvent.click(screen.getByLabelText('3 Stars'));

    expect(onChange).toHaveBeenLastCalledWith(3);
  });

  it('shows the default value', () => {
    render(<RatingInput label="Quality" defaultValue={4} />);
    expect((screen.getByLabelText('4 Stars') as HTMLInputElement).checked).toBe(true);
  });
});
