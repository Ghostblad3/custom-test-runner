import { Button } from '@mui/material';
import { Heavy0586 } from '../barrel-components';

export interface BorderedRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedRefreshButton({ label = 'BorderedRefreshButton', onAction }: BorderedRefreshButtonProps) {
  return (
    <>
      <Heavy0586 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
