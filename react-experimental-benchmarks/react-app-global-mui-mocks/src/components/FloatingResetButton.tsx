import { Button } from '@mui/material';

export interface FloatingResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingResetButton({ label = 'FloatingResetButton', onAction }: FloatingResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
