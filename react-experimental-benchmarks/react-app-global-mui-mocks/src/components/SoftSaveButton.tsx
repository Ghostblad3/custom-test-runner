import { Button } from '@mui/material';

export interface SoftSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftSaveButton({ label = 'SoftSaveButton', onAction }: SoftSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
