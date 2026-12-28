import { Button } from '@mui/material';

export interface SubtleResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleResetButton({ label = 'SubtleResetButton', onAction }: SubtleResetButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
