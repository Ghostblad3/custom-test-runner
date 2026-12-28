import { Button } from '@mui/material';

export interface BorderedUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedUploadButton({ label = 'BorderedUploadButton', onAction }: BorderedUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
