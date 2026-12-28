import { Button } from '@mui/material';

export interface LargeSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeSaveButton({ label = 'LargeSaveButton', onAction }: LargeSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
