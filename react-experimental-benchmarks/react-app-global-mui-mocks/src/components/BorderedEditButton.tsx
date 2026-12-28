import { Button } from '@mui/material';

export interface BorderedEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedEditButton({ label = 'BorderedEditButton', onAction }: BorderedEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
