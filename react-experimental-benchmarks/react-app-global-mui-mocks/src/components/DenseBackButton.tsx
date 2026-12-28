import { Button } from '@mui/material';

export interface DenseBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseBackButton({ label = 'DenseBackButton', onAction }: DenseBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
