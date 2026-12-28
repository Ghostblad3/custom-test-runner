import { Button } from '@mui/material';

export interface GhostUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostUploadButton({ label = 'GhostUploadButton', onAction }: GhostUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
