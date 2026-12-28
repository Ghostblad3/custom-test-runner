import { Button } from '@mui/material';

export interface LargeDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeDownloadButton({ label = 'LargeDownloadButton', onAction }: LargeDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
