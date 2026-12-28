import { Button } from '@mui/material';
import { Heavy0360 } from '../barrel-components';

export interface CompactRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactRefreshButton({ label = 'CompactRefreshButton', onAction }: CompactRefreshButtonProps) {
  return (
    <>
      <Heavy0360 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
