import { Button } from '@mui/material';

export interface StackedSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedSubmitButton({ label = 'StackedSubmitButton', onAction }: StackedSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
