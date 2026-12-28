import { Button } from '@mui/material';
import { Heavy0875 } from '../barrel-components';

export interface BorderedLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedLoginButton({ label = 'BorderedLoginButton', onAction }: BorderedLoginButtonProps) {
  return (
    <>
      <Heavy0875 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
