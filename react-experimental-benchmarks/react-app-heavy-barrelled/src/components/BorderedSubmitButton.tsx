import { Button } from '@mui/material';
import { Heavy0011 } from '../barrel-components';

export interface BorderedSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedSubmitButton({ label = 'BorderedSubmitButton', onAction }: BorderedSubmitButtonProps) {
  return (
    <>
      <Heavy0011 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
