import { Button } from '@mui/material';

export interface DenseResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseResetButton({ label = 'DenseResetButton', onAction }: DenseResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
