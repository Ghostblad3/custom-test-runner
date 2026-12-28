import { Button } from '@mui/material';

export interface SoftEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftEditButton({ label = 'SoftEditButton', onAction }: SoftEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
