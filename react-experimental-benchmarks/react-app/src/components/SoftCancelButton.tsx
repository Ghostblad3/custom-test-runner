import { Button } from '@mui/material';

export interface SoftCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftCancelButton({ label = 'SoftCancelButton', onAction }: SoftCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
