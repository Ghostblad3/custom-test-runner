import { Button } from '@mui/material';

export interface GhostBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostBackButton({ label = 'GhostBackButton', onAction }: GhostBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
