import { Button } from '@mui/material';

export interface PrimaryRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryRefreshButton({ label = 'PrimaryRefreshButton', onAction }: PrimaryRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
