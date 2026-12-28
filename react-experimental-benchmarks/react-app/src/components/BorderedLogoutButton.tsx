import { Button } from '@mui/material';

export interface BorderedLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedLogoutButton({ label = 'BorderedLogoutButton', onAction }: BorderedLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
