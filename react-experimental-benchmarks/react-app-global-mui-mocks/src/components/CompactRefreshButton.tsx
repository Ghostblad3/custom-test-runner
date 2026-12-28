import { Button } from '@mui/material';

export interface CompactRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactRefreshButton({ label = 'CompactRefreshButton', onAction }: CompactRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
