import { Button } from '@mui/material';

export interface InlineRefreshButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineRefreshButton({ label = 'InlineRefreshButton', onAction }: InlineRefreshButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
