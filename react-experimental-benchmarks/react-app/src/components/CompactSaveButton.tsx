import { Button } from '@mui/material';

export interface CompactSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactSaveButton({ label = 'CompactSaveButton', onAction }: CompactSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
