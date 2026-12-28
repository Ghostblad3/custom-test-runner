import { Button } from '@mui/material';
import { Heavy0635 } from '../barrel-components';

export interface BorderedDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedDeleteButton({ label = 'BorderedDeleteButton', onAction }: BorderedDeleteButtonProps) {
  return (
    <>
      <Heavy0635 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
