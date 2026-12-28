import { Button } from '@mui/material';
import { Heavy0246 } from '../barrel-components';

export interface BorderedSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedSaveButton({ label = 'BorderedSaveButton', onAction }: BorderedSaveButtonProps) {
  return (
    <>
      <Heavy0246 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
