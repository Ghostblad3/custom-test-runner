import { Button } from '@mui/material';

export interface SoftDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftDownloadButton({ label = 'SoftDownloadButton', onAction }: SoftDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
