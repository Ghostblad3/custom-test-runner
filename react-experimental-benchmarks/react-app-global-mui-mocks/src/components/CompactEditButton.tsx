import { Button } from '@mui/material';

export interface CompactEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactEditButton({ label = 'CompactEditButton', onAction }: CompactEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
