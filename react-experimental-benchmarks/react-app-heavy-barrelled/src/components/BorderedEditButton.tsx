import { Button } from '@mui/material';
import { Heavy0726 } from '../barrel-components';

export interface BorderedEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedEditButton({ label = 'BorderedEditButton', onAction }: BorderedEditButtonProps) {
  return (
    <>
      <Heavy0726 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
