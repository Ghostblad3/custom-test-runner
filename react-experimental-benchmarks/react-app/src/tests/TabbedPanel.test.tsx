import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TabbedPanel } from '../components/TabbedPanel';

const tabs = [
  { label: 'Overview', content: 'Overview text' },
  { label: 'Details', content: 'Details text' },
];

describe('TabbedPanel', () => {
  it('shows the first tab by default', () => {
    render(<TabbedPanel tabs={tabs} />);
    expect(screen.getByText('Overview text')).toBeTruthy();
    expect(screen.queryByText('Details text')).toBeNull();
  });

  it('switches content when another tab is selected', () => {
    render(<TabbedPanel tabs={tabs} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Details' }));
    expect(screen.getByText('Details text')).toBeTruthy();
    expect(screen.queryByText('Overview text')).toBeNull();
  });
});
