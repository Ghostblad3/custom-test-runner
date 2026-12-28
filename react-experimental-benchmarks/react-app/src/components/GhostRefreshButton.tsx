import { Button } from '@mui/material';

export interface GhostRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostRefreshButton({ label = 'GhostRefreshButton', onAction }: GhostRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
