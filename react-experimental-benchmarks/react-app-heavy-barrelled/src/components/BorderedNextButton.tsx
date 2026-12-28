import { Button } from '@mui/material';
import { Heavy0621 } from '../barrel-components';

export interface BorderedNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedNextButton({ label = 'BorderedNextButton', onAction }: BorderedNextButtonProps) {
  return (
    <>
      <Heavy0621 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
