import { Button } from '@mui/material';
import { Heavy0762 } from '../barrel-components';

export interface PrimaryRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryRefreshButton({ label = 'PrimaryRefreshButton', onAction }: PrimaryRefreshButtonProps) {
  return (
    <>
      <Heavy0762 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
