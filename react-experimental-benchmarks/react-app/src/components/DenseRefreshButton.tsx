import { Button } from '@mui/material';

export interface DenseRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseRefreshButton({ label = 'DenseRefreshButton', onAction }: DenseRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
