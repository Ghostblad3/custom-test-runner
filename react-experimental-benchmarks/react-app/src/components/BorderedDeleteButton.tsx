import { Button } from '@mui/material';

export interface BorderedDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedDeleteButton({ label = 'BorderedDeleteButton', onAction }: BorderedDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
