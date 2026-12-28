import { Button } from '@mui/material';

export interface BorderedSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedSaveButton({ label = 'BorderedSaveButton', onAction }: BorderedSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
