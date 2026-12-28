import { Button } from '@mui/material';

export interface BorderedLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedLoginButton({ label = 'BorderedLoginButton', onAction }: BorderedLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
