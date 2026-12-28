import { Button } from '@mui/material';

export interface BorderedDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedDownloadButton({ label = 'BorderedDownloadButton', onAction }: BorderedDownloadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
