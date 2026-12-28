import { Button } from '@mui/material';

export interface DenseCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseCancelButton({ label = 'DenseCancelButton', onAction }: DenseCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
