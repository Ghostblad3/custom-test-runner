import { Button } from '@mui/material';

export interface LargeRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeRefreshButton({ label = 'LargeRefreshButton', onAction }: LargeRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
