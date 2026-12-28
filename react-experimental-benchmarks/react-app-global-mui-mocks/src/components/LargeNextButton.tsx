import { Button } from '@mui/material';

export interface LargeNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeNextButton({ label = 'LargeNextButton', onAction }: LargeNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
