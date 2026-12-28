import { Button } from '@mui/material';

export interface StackedCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedCancelButton({ label = 'StackedCancelButton', onAction }: StackedCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
