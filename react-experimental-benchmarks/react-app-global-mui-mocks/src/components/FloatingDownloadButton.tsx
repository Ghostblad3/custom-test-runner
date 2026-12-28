import { Button } from '@mui/material';

export interface FloatingDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingDownloadButton({ label = 'FloatingDownloadButton', onAction }: FloatingDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
