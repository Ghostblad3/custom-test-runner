import { Button } from '@mui/material';

export interface GhostSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostSaveButton({ label = 'GhostSaveButton', onAction }: GhostSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
