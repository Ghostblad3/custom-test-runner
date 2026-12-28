import { Button } from '@mui/material';
import { Heavy0005 } from '../barrel-components';

export interface BorderedCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedCancelButton({ label = 'BorderedCancelButton', onAction }: BorderedCancelButtonProps) {
  return (
    <>
      <Heavy0005 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
