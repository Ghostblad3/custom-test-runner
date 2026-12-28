import { Button } from '@mui/material';

export interface SoftRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftRefreshButton({ label = 'SoftRefreshButton', onAction }: SoftRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
