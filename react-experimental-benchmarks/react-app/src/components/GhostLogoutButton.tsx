import { Button } from '@mui/material';

export interface GhostLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostLogoutButton({ label = 'GhostLogoutButton', onAction }: GhostLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
