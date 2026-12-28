import { Button } from '@mui/material';

export interface StackedResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedResetButton({ label = 'StackedResetButton', onAction }: StackedResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
