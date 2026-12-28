import { Button } from '@mui/material';

export interface BorderedSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedSubmitButton({ label = 'BorderedSubmitButton', onAction }: BorderedSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
