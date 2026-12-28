import { Button } from '@mui/material';

export interface DenseEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseEditButton({ label = 'DenseEditButton', onAction }: DenseEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
