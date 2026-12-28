import { Button } from '@mui/material';

export interface StackedBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedBackButton({ label = 'StackedBackButton', onAction }: StackedBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
