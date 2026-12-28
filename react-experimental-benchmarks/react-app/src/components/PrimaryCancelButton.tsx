import { Button } from '@mui/material';

export interface PrimaryCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryCancelButton({ label = 'PrimaryCancelButton', onAction }: PrimaryCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
