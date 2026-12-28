import { Button } from '@mui/material';

export interface DenseDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseDownloadButton({ label = 'DenseDownloadButton', onAction }: DenseDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
