import { Button } from '@mui/material';

export interface PrimaryDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryDeleteButton({ label = 'PrimaryDeleteButton', onAction }: PrimaryDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
