import { Button } from '@mui/material';

export interface SubtleLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleLogoutButton({ label = 'SubtleLogoutButton', onAction }: SubtleLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
