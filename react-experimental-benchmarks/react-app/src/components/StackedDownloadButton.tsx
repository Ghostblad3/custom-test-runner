import { Button } from '@mui/material';

export interface StackedDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedDownloadButton({ label = 'StackedDownloadButton', onAction }: StackedDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
