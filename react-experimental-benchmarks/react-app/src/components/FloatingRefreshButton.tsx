import { Button } from '@mui/material';

export interface FloatingRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingRefreshButton({ label = 'FloatingRefreshButton', onAction }: FloatingRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
