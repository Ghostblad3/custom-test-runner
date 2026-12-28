import { Button } from '@mui/material';

export interface DenseLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseLogoutButton({ label = 'DenseLogoutButton', onAction }: DenseLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
