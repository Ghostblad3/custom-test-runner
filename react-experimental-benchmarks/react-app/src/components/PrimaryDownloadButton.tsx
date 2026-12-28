import { Button } from '@mui/material';

export interface PrimaryDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryDownloadButton({ label = 'PrimaryDownloadButton', onAction }: PrimaryDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
