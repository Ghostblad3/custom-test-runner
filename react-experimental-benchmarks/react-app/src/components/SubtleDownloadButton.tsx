import { Button } from '@mui/material';

export interface SubtleDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleDownloadButton({ label = 'SubtleDownloadButton', onAction }: SubtleDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
