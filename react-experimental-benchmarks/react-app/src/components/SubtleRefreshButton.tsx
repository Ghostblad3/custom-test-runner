import { Button } from '@mui/material';

export interface SubtleRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleRefreshButton({ label = 'SubtleRefreshButton', onAction }: SubtleRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
