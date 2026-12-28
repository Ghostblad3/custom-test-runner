import { Button } from '@mui/material';

export interface BorderedNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedNextButton({ label = 'BorderedNextButton', onAction }: BorderedNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
