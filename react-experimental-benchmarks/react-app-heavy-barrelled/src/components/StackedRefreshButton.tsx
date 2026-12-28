import { Button } from '@mui/material';
import { Heavy0051 } from '../barrel-components';

export interface StackedRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedRefreshButton({ label = 'StackedRefreshButton', onAction }: StackedRefreshButtonProps) {
  return (
    <>
      <Heavy0051 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
