import { Button } from '@mui/material';

export interface LargeCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeCancelButton({ label = 'LargeCancelButton', onAction }: LargeCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
