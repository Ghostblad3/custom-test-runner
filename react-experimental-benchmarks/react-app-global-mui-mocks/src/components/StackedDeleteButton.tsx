import { Button } from '@mui/material';

export interface StackedDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedDeleteButton({ label = 'StackedDeleteButton', onAction }: StackedDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
