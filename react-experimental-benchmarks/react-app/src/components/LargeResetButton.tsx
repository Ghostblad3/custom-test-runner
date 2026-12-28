import { Button } from '@mui/material';

export interface LargeResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeResetButton({ label = 'LargeResetButton', onAction }: LargeResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
