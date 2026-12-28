import { Button } from '@mui/material';

export interface LargeSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeSubmitButton({ label = 'LargeSubmitButton', onAction }: LargeSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
