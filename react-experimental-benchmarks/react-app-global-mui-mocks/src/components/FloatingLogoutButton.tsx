import { Button } from '@mui/material';

export interface FloatingLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingLogoutButton({ label = 'FloatingLogoutButton', onAction }: FloatingLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
