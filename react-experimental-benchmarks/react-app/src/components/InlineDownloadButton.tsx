import { Button } from '@mui/material';

export interface InlineDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineDownloadButton({ label = 'InlineDownloadButton', onAction }: InlineDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
