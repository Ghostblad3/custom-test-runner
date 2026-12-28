import { Button } from '@mui/material';

export interface CompactCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactCancelButton({ label = 'CompactCancelButton', onAction }: CompactCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
