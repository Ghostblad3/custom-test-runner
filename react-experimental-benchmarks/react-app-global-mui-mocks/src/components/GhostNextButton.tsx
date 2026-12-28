import { Button } from '@mui/material';

export interface GhostNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostNextButton({ label = 'GhostNextButton', onAction }: GhostNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
