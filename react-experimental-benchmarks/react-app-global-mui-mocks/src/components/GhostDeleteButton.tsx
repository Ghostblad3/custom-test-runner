import { Button } from '@mui/material';

export interface GhostDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostDeleteButton({ label = 'GhostDeleteButton', onAction }: GhostDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
