import { Button } from '@mui/material';
import { Heavy0220 } from '../barrel-components';

export interface BorderedResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedResetButton({ label = 'BorderedResetButton', onAction }: BorderedResetButtonProps) {
  return (
    <>
      <Heavy0220 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
