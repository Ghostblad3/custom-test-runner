import { Button } from '@mui/material';

export interface CompactDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactDownloadButton({ label = 'CompactDownloadButton', onAction }: CompactDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
