import { Button } from '@mui/material';

export interface CompactResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactResetButton({ label = 'CompactResetButton', onAction }: CompactResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
