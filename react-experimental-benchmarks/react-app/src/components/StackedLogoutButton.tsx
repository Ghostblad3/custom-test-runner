import { Button } from '@mui/material';

export interface StackedLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedLogoutButton({ label = 'StackedLogoutButton', onAction }: StackedLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
