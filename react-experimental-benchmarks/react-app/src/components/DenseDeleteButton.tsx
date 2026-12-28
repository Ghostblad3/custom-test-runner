import { Button } from '@mui/material';

export interface DenseDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseDeleteButton({ label = 'DenseDeleteButton', onAction }: DenseDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
