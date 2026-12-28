import { Button } from '@mui/material';

export interface PrimaryLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryLogoutButton({ label = 'PrimaryLogoutButton', onAction }: PrimaryLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
