import { Button } from '@mui/material';
import { Heavy0905 } from '../barrel-components';

export interface LargeRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeRefreshButton({ label = 'LargeRefreshButton', onAction }: LargeRefreshButtonProps) {
  return (
    <>
      <Heavy0905 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
