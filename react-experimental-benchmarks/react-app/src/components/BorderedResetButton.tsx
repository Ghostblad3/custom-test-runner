import { Button } from '@mui/material';

export interface BorderedResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedResetButton({ label = 'BorderedResetButton', onAction }: BorderedResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
