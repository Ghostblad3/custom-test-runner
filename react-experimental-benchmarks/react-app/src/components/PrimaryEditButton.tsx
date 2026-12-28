import { Button } from '@mui/material';

export interface PrimaryEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryEditButton({ label = 'PrimaryEditButton', onAction }: PrimaryEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
