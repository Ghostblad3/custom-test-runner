import { Button } from '@mui/material';
import { Heavy0160 } from '../barrel-components';

export interface BorderedLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedLogoutButton({ label = 'BorderedLogoutButton', onAction }: BorderedLogoutButtonProps) {
  return (
    <>
      <Heavy0160 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
