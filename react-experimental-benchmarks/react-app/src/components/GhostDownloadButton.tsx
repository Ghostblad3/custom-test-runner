import { Button } from '@mui/material';

export interface GhostDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostDownloadButton({ label = 'GhostDownloadButton', onAction }: GhostDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
