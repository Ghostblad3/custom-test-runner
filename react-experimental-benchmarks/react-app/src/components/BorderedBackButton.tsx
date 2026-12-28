import { Button } from '@mui/material';

export interface BorderedBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedBackButton({ label = 'BorderedBackButton', onAction }: BorderedBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
