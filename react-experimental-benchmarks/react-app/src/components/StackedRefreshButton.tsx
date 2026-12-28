import { Button } from '@mui/material';

export interface StackedRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedRefreshButton({ label = 'StackedRefreshButton', onAction }: StackedRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
