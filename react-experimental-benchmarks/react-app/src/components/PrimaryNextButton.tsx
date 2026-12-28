import { Button } from '@mui/material';

export interface PrimaryNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryNextButton({ label = 'PrimaryNextButton', onAction }: PrimaryNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
