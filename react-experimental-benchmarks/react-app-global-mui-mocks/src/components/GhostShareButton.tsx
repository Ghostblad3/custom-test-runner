import { Button } from '@mui/material';

export interface GhostShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostShareButton({ label = 'GhostShareButton', onAction }: GhostShareButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
