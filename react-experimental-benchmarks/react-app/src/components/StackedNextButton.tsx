import { Button } from '@mui/material';

export interface StackedNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedNextButton({ label = 'StackedNextButton', onAction }: StackedNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
