import { Button } from '@mui/material';
import { Heavy0275 } from '../barrel-components';

export interface BorderedBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedBackButton({ label = 'BorderedBackButton', onAction }: BorderedBackButtonProps) {
  return (
    <>
      <Heavy0275 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
