import { Button } from '@mui/material';

export interface StackedEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedEditButton({ label = 'StackedEditButton', onAction }: StackedEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
