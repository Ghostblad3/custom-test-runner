import { Button } from '@mui/material';

export interface DenseNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseNextButton({ label = 'DenseNextButton', onAction }: DenseNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
