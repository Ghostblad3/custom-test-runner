import { Button } from '@mui/material';
import { Heavy0576 } from '../barrel-components';

export interface GhostRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostRefreshButton({ label = 'GhostRefreshButton', onAction }: GhostRefreshButtonProps) {
  return (
    <>
      <Heavy0576 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
