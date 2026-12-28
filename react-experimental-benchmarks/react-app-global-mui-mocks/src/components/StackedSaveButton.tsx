import { Button } from '@mui/material';

export interface StackedSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedSaveButton({ label = 'StackedSaveButton', onAction }: StackedSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
