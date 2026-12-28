import { Button } from '@mui/material';

export interface SoftResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftResetButton({ label = 'SoftResetButton', onAction }: SoftResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
