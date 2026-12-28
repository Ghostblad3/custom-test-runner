import { Button } from '@mui/material';

export interface DenseSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseSubmitButton({ label = 'DenseSubmitButton', onAction }: DenseSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
