import { Button } from '@mui/material';

export interface CompactDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactDeleteButton({ label = 'CompactDeleteButton', onAction }: CompactDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
