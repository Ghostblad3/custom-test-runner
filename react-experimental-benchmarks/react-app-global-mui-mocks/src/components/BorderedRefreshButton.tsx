import { Button } from '@mui/material';

export interface BorderedRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedRefreshButton({ label = 'BorderedRefreshButton', onAction }: BorderedRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
