import { Button } from '@mui/material';

export interface BorderedCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedCancelButton({ label = 'BorderedCancelButton', onAction }: BorderedCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
