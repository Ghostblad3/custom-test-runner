import { Button } from '@mui/material';

export interface GhostCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostCopyButton({ label = 'GhostCopyButton', onAction }: GhostCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
