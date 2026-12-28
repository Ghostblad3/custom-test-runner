import { Button } from '@mui/material';

export interface SoftDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftDeleteButton({ label = 'SoftDeleteButton', onAction }: SoftDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
