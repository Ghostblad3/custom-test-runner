import { Button } from '@mui/material';

export interface GhostCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostCancelButton({ label = 'GhostCancelButton', onAction }: GhostCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
