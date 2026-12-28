import { Button } from '@mui/material';

export interface GhostEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostEditButton({ label = 'GhostEditButton', onAction }: GhostEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
