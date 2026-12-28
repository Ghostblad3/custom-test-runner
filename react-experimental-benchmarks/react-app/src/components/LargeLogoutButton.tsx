import { Button } from '@mui/material';

export interface LargeLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeLogoutButton({ label = 'LargeLogoutButton', onAction }: LargeLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
