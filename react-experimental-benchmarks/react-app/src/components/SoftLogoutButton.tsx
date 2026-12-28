import { Button } from '@mui/material';

export interface SoftLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftLogoutButton({ label = 'SoftLogoutButton', onAction }: SoftLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
