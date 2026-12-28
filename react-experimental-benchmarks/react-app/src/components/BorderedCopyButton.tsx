import { Button } from '@mui/material';

export interface BorderedCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedCopyButton({ label = 'BorderedCopyButton', onAction }: BorderedCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
