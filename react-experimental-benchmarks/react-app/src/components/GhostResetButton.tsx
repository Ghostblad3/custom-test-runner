import { Button } from '@mui/material';

export interface GhostResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostResetButton({ label = 'GhostResetButton', onAction }: GhostResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
