import { Button } from '@mui/material';

export interface StackedCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedCopyButton({ label = 'StackedCopyButton', onAction }: StackedCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
