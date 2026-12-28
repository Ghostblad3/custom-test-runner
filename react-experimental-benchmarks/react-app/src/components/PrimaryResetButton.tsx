import { Button } from '@mui/material';

export interface PrimaryResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryResetButton({ label = 'PrimaryResetButton', onAction }: PrimaryResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
